---
title: Build a Go Project - Task Manager REST API (Zero to Live)
sidebar_position: 93
---

# Build a Go Project: Task Manager REST API

## What you will learn

- What a REST API is
- How to build a real Task Manager API with only the Go standard library
- How to save data in a file, test the API, and publish the project
- How to present this project on your CV and GitHub

:::info
You need **Go 1.22 or newer**, because the code uses the new routing style like `"GET /tasks"` and `{id}` inside paths. Check with `go version`.
:::

## 1. Theory

### What is a REST API?

An **API** lets one program talk to another program. A **REST API** does this over the web using these request types:

| Request | Meaning | Our route |
|---|---|---|
| `GET` | Read data | `GET /tasks` |
| `POST` | Create data | `POST /tasks` |
| `PUT` | Replace or update data | `PUT /tasks/{id}` |
| `DELETE` | Remove data | `DELETE /tasks/{id}` |

The data travels as **JSON**, for example `{"title":"Learn Go","done":false}`.

### What we are building

A Task Manager API:

- Add a task
- See all tasks
- Update a task (change the title or mark it done)
- Delete a task
- Tasks are saved in a `tasks.json` file, so they stay after you restart the server

### Why this project helps your CV

Employers like it because it shows: HTTP routes, JSON, error handling, a mutex for safe data, file saving, tests and Docker. Put it on GitHub with a clear README.

## 2. Practical: build it step by step

### Step 1: Create the project

```powershell
mkdir task-api
```

```powershell
cd task-api
```

```powershell
go mod init taskapi
```

### Step 2: Create `main.go`

Create a file named `main.go` and paste the full code below.

```go
package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Task is one item in the task list.
type Task struct {
	ID        int       `json:"id"`
	Title     string    `json:"title"`
	Done      bool      `json:"done"`
	CreatedAt time.Time `json:"created_at"`
}

// Store keeps all tasks in memory and saves them to a file.
type Store struct {
	mu     sync.Mutex
	tasks  []Task
	nextID int
	file   string
}

// NewStore loads tasks from the file if it exists.
func NewStore(file string) *Store {
	s := &Store{tasks: []Task{}, nextID: 1, file: file}

	data, err := os.ReadFile(file)
	if err == nil {
		if jsonErr := json.Unmarshal(data, &s.tasks); jsonErr != nil {
			log.Println("could not read saved tasks:", jsonErr)
			s.tasks = []Task{}
		}
	}
	if s.tasks == nil {
		s.tasks = []Task{}
	}

	for _, t := range s.tasks {
		if t.ID >= s.nextID {
			s.nextID = t.ID + 1
		}
	}
	return s
}

// save writes all tasks to the file. The caller must hold the lock.
func (s *Store) save() error {
	data, err := json.MarshalIndent(s.tasks, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(s.file, data, 0644)
}

// List returns a copy of all tasks.
func (s *Store) List() []Task {
	s.mu.Lock()
	defer s.mu.Unlock()

	out := make([]Task, len(s.tasks))
	copy(out, s.tasks)
	return out
}

// Create adds a new task.
func (s *Store) Create(title string) (Task, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	t := Task{ID: s.nextID, Title: title, CreatedAt: time.Now()}
	s.nextID++
	s.tasks = append(s.tasks, t)
	return t, s.save()
}

// Update changes the title and done status. The bool result tells if the task was found.
func (s *Store) Update(id int, title string, done bool) (Task, bool, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for i := range s.tasks {
		if s.tasks[i].ID == id {
			s.tasks[i].Title = title
			s.tasks[i].Done = done
			return s.tasks[i], true, s.save()
		}
	}
	return Task{}, false, nil
}

// Delete removes a task. The bool result tells if the task was found.
func (s *Store) Delete(id int) (bool, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for i := range s.tasks {
		if s.tasks[i].ID == id {
			s.tasks = append(s.tasks[:i], s.tasks[i+1:]...)
			return true, s.save()
		}
	}
	return false, nil
}

// ---------- HTTP helpers ----------

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(v); err != nil {
		log.Println("write response:", err)
	}
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

func parseID(r *http.Request) (int, bool) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil || id < 1 {
		return 0, false
	}
	return id, true
}

type taskInput struct {
	Title string `json:"title"`
	Done  bool   `json:"done"`
}

func decodeTask(w http.ResponseWriter, r *http.Request) (taskInput, bool) {
	var in taskInput
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)

	if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON body")
		return in, false
	}

	in.Title = strings.TrimSpace(in.Title)
	if in.Title == "" {
		writeError(w, http.StatusBadRequest, "title is required")
		return in, false
	}
	return in, true
}

// ---------- HTTP handlers ----------

// API holds the store used by all handlers.
type API struct {
	store *Store
}

func (a *API) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func (a *API) listTasks(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, a.store.List())
}

func (a *API) createTask(w http.ResponseWriter, r *http.Request) {
	in, ok := decodeTask(w, r)
	if !ok {
		return
	}

	t, err := a.store.Create(in.Title)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "could not save task")
		return
	}
	writeJSON(w, http.StatusCreated, t)
}

func (a *API) updateTask(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "invalid task id")
		return
	}

	in, ok := decodeTask(w, r)
	if !ok {
		return
	}

	t, found, err := a.store.Update(id, in.Title, in.Done)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "could not save task")
		return
	}
	if !found {
		writeError(w, http.StatusNotFound, "task not found")
		return
	}
	writeJSON(w, http.StatusOK, t)
}

func (a *API) deleteTask(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(r)
	if !ok {
		writeError(w, http.StatusBadRequest, "invalid task id")
		return
	}

	found, err := a.store.Delete(id)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "could not save task")
		return
	}
	if !found {
		writeError(w, http.StatusNotFound, "task not found")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

// newMux connects URLs to handlers.
func newMux(api *API) *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", api.health)
	mux.HandleFunc("GET /tasks", api.listTasks)
	mux.HandleFunc("POST /tasks", api.createTask)
	mux.HandleFunc("PUT /tasks/{id}", api.updateTask)
	mux.HandleFunc("DELETE /tasks/{id}", api.deleteTask)
	return mux
}

func main() {
	api := &API{store: NewStore("tasks.json")}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	srv := &http.Server{
		Addr:              ":" + port,
		Handler:           newMux(api),
		ReadHeaderTimeout: 5 * time.Second,
	}

	log.Println("Task API running on http://localhost:" + port)
	log.Fatal(srv.ListenAndServe())
}
```

### Step 3: Run the server

```powershell
go run .
```

**Output:**

```text
2026/12/06 10:00:00 Task API running on http://localhost:8080
```

(The date and time on your screen will be different.) Leave this terminal open. Open a **second terminal** in VS Code for the next steps.

### Step 4: Try the API

:::caution
In PowerShell, plain `curl` is not the real curl. Use `Invoke-RestMethod`, as shown below.
:::

Health check:

```powershell
Invoke-RestMethod http://localhost:8080/health
```

Add a task:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8080/tasks -ContentType "application/json" -Body '{"title":"Learn Go"}'
```

**Output (the time will differ):**

```text
id title    done created_at
-- -----    ---- ----------
 1 Learn Go False 12/6/2026 10:01:00 AM
```

Add another task:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8080/tasks -ContentType "application/json" -Body '{"title":"Build my CV project"}'
```

See all tasks:

```powershell
Invoke-RestMethod http://localhost:8080/tasks
```

Mark task 1 as done:

```powershell
Invoke-RestMethod -Method Put -Uri http://localhost:8080/tasks/1 -ContentType "application/json" -Body '{"title":"Learn Go","done":true}'
```

Delete task 2:

```powershell
Invoke-RestMethod -Method Delete -Uri http://localhost:8080/tasks/2
```

A successful delete shows no output. Now look inside the new `tasks.json` file in your folder. Your data is saved there.

Try a wrong request:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8080/tasks -ContentType "application/json" -Body '{"title":"   "}'
```

PowerShell shows an error, because the API answers `400 Bad Request` with the message `title is required`. That is correct behaviour.

To stop the server, click its terminal and press `Ctrl + C`.

### Step 5: Add tests

Create a file named `main_test.go`:

```go
package main

import (
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
)

func newTestMux(t *testing.T) *http.ServeMux {
	t.Helper()
	api := &API{store: NewStore(filepath.Join(t.TempDir(), "tasks.json"))}
	return newMux(api)
}

func TestCreateAndListTasks(t *testing.T) {
	mux := newTestMux(t)

	body := strings.NewReader(`{"title":"Learn Go"}`)
	req := httptest.NewRequest(http.MethodPost, "/tasks", body)
	rec := httptest.NewRecorder()
	mux.ServeHTTP(rec, req)
	if rec.Code != http.StatusCreated {
		t.Fatalf("create: got status %d, want %d", rec.Code, http.StatusCreated)
	}

	req = httptest.NewRequest(http.MethodGet, "/tasks", nil)
	rec = httptest.NewRecorder()
	mux.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("list: got status %d, want %d", rec.Code, http.StatusOK)
	}
	if !strings.Contains(rec.Body.String(), "Learn Go") {
		t.Errorf("list body %q does not contain the new task", rec.Body.String())
	}
}

func TestCreateTaskWithoutTitle(t *testing.T) {
	mux := newTestMux(t)

	req := httptest.NewRequest(http.MethodPost, "/tasks", strings.NewReader(`{"title":"  "}`))
	rec := httptest.NewRecorder()
	mux.ServeHTTP(rec, req)
	if rec.Code != http.StatusBadRequest {
		t.Fatalf("got status %d, want %d", rec.Code, http.StatusBadRequest)
	}
}

func TestUpdateMissingTask(t *testing.T) {
	mux := newTestMux(t)

	req := httptest.NewRequest(http.MethodPut, "/tasks/99", strings.NewReader(`{"title":"x"}`))
	rec := httptest.NewRecorder()
	mux.ServeHTTP(rec, req)
	if rec.Code != http.StatusNotFound {
		t.Fatalf("got status %d, want %d", rec.Code, http.StatusNotFound)
	}
}
```

Run the tests:

```powershell
go test ./...
```

**Output (the time will differ):**

```text
ok  	taskapi	0.012s
```

### Step 6: Put it on GitHub

Create a `.gitignore` file with this content, so the program file and your saved data are not uploaded:

```text
tasks.json
*.exe
```

Create a new empty repository on GitHub named `task-api` (no README). Then run:

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "Task Manager REST API in Go"
```

```powershell
git branch -M main
```

```powershell
git remote add origin https://github.com/adnankhan112/task-api.git
```

```powershell
git push -u origin main
```

### Step 7: Make it "live"

An API is not a static page, so GitHub Pages cannot host it. You need a host that runs programs. Many hosts (Render, Railway, Fly.io and others) can run a Docker container. Their free plans and rules change often, so read the current plan on their website before you choose.

1. Set the Go version in `go.mod` to match the Docker image below:

```powershell
go mod edit -go=1.22
```

2. Create a file named `Dockerfile` (no extension):

```dockerfile
FROM golang:1.22 AS build
WORKDIR /app
COPY . .
RUN CGO_ENABLED=0 go build -o taskapi .

FROM gcr.io/distroless/static-debian12
COPY --from=build /app/taskapi /taskapi
EXPOSE 8080
CMD ["/taskapi"]
```

3. Push the new file to GitHub:

```powershell
git add .
```

```powershell
git commit -m "Add Dockerfile"
```

```powershell
git push
```

4. In your chosen host, create a new web service from your GitHub repository and choose the Docker option. The app reads the `PORT` setting from the host automatically.

:::caution
On many hosts the disk is reset when the app restarts, so `tasks.json` can be lost. For a real product you would use a database such as PostgreSQL. For a portfolio project, a note about this in your README is fine.
:::

I could not run Go in my own test environment, so the code was written and checked by reading, not by running. If any command shows an error, copy the full error message and send it to me. I will fix it.

## 3. Examples: how to show this on your CV

**CV line (copy and edit):**

> Task Manager REST API (Go): built a JSON API with CRUD routes, input validation, mutex-protected storage, file persistence, automated tests, and Docker deployment. GitHub: link here

**README should have:** what the project does, how to run it (`go run .`), the list of routes, example requests, and how to run the tests.

## Common mistakes

- Using an old Go version. `"GET /tasks"` style routes need Go 1.22 or newer.
- Using plain `curl` in PowerShell. Use `Invoke-RestMethod` or `curl.exe`.
- Forgetting `Content-Type: application/json` in POST and PUT requests.
- Running `go run main.go` when the project has more than one `.go` file. Use `go run .`.
- Uploading `tasks.json` or `.exe` files to GitHub.

## Key points

- A REST API uses GET, POST, PUT and DELETE on routes like `/tasks`.
- A `sync.Mutex` protects data when many requests arrive together.
- Always validate input and return the right status code (400, 404, 201, 204).
- Tests with `httptest` check your API without starting a real server.
- Docker lets you run the same app on any host.

## Practice questions

1. Which HTTP request creates a new task?
2. Why does the `Store` use a `sync.Mutex`?
3. Which status code means "task not found"?
4. How do you stop the server in the terminal?
5. Add a new route `GET /tasks/count` that returns how many tasks exist. What would you change?

<details>
<summary>Show answers</summary>

1. `POST /tasks`.
2. Many requests can arrive at the same time, and each one runs in its own goroutine. The lock stops them from changing the task list at the same moment.
3. `404` (`http.StatusNotFound`).
4. Press `Ctrl + C` in that terminal.
5. Add a method `Count()` to `Store` that locks and returns `len(s.tasks)`, add a handler `countTasks` that writes the number as JSON, and register it in `newMux` with `mux.HandleFunc("GET /tasks/count", api.countTasks)`. Go 1.22 prefers the more specific path, so it does not clash with `PUT /tasks/{id}` or `DELETE /tasks/{id}`.

</details>
