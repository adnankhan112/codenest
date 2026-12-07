---
title: Go Best Practices - Clean, Safe and Tested Code
sidebar_position: 92
---

# Go Best Practices

## What you will learn

- The tools that keep Go code clean: `gofmt` and `go vet`
- How to name things the Go way
- How to handle and wrap errors properly
- How to write a test
- Basic safety and speed habits

:::note
In HTML tutorials this slot is "Accessibility and SEO". Those ideas do not apply to Go, so this page teaches the habits that make Go code professional instead.
:::

## 1. Theory

### Good Go code is boring and clear

Go teams value code that anyone can read. These rules help:

1. **Format with `gofmt`.** Go has one official style. Never argue about spaces and tabs.
2. **Check with `go vet`.** It finds suspicious code that still compiles.
3. **Short, clear names.** A short name for a small scope (`i`, `n`, `err`), a descriptive name for a bigger scope (`taskStore`).
4. **Capital letter means public.** `Task` can be used by other packages, `task` cannot.
5. **Handle every error.** Never throw an error away without a reason.
6. **Keep functions small.** One function, one job.
7. **Write tests.** Go has testing built in.

### Names in Go

| Thing | Style | Example |
|---|---|---|
| Public function or type | `PascalCase` | `NewStore`, `Task` |
| Private function or variable | `camelCase` | `parseID`, `nextID` |
| Package | short, lowercase, one word | `store`, `auth` |
| File | lowercase, may use underscore | `task_store.go` |

## 2. Practical: the daily tool commands

Run these from your project folder, one by one.

Format all code:

```powershell
gofmt -w .
```

Find suspicious code:

```powershell
go vet ./...
```

Run all tests:

```powershell
go test ./...
```

Remove unused dependencies from `go.mod`:

```powershell
go mod tidy
```

## 3. Examples

### Example 1: Wrap errors so you know where they came from

Use `fmt.Errorf` with `%w` to add context. Use `errors.Is` to check the original error.

```go
package main

import (
	"errors"
	"fmt"
	"os"
)

func readConfig(path string) error {
	_, err := os.ReadFile(path)
	if err != nil {
		return fmt.Errorf("read config: %w", err)
	}
	return nil
}

func main() {
	err := readConfig("missing.txt")
	if errors.Is(err, os.ErrNotExist) {
		fmt.Println("File not found:", err)
	}
}
```

**Output on Linux and macOS:**

```text
File not found: read config: open missing.txt: no such file or directory
```

On Windows the last part of the message is different (it says `The system cannot find the file specified.`). The first part, `File not found: read config: open missing.txt:`, is the same.

### Example 2: Always close what you open

`defer` runs when the function ends, even if an error happens in the middle. Put it right after the open call succeeds.

```go
package main

import (
	"fmt"
	"os"
)

func main() {
	f, err := os.Create("note.txt")
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	defer f.Close()

	_, err = f.WriteString("Hello from Go\n")
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Println("File written")
}
```

**Output:**

```text
File written
```

### Example 3: Write a table-driven test

Create two files in the same folder. First `main.go`:

```go
package main

import "fmt"

func Add(a, b int) int {
	return a + b
}

func main() {
	fmt.Println(Add(2, 3))
}
```

Now `main_test.go`. A test file name must end with `_test.go`, and a test function must start with `Test`:

```go
package main

import "testing"

func TestAdd(t *testing.T) {
	tests := []struct {
		name string
		a, b int
		want int
	}{
		{"positive", 2, 3, 5},
		{"negative", -1, -4, -5},
		{"zero", 0, 7, 7},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := Add(tt.a, tt.b); got != tt.want {
				t.Errorf("Add(%d, %d) = %d, want %d", tt.a, tt.b, got, tt.want)
			}
		})
	}
}
```

Run it:

```powershell
go test -v
```

**Output (the time will be different on your computer):**

```text
=== RUN   TestAdd
=== RUN   TestAdd/positive
=== RUN   TestAdd/negative
=== RUN   TestAdd/zero
--- PASS: TestAdd (0.00s)
    --- PASS: TestAdd/positive (0.00s)
    --- PASS: TestAdd/negative (0.00s)
    --- PASS: TestAdd/zero (0.00s)
PASS
ok  	hello	0.003s
```

The name after `ok` is your module name from `go.mod`.

### Example 4: Speed habit, reserve space for slices

If you know how many items will come, tell Go. It avoids extra copying.

```go
package main

import "fmt"

func main() {
	n := 5
	squares := make([]int, 0, n)
	for i := 1; i <= n; i++ {
		squares = append(squares, i*i)
	}
	fmt.Println(squares, len(squares), cap(squares))
}
```

**Output:**

```text
[1 4 9 16 25] 5 5
```

`make([]int, 0, n)` creates an empty slice with room for `n` items.

### Example 5: Safety habits

- Never write passwords or API keys in your code. Read them from environment variables with `os.Getenv("NAME")`.
- Never trust input. Check that a title is not empty, an id is a positive number, and a request body is not huge.
- Do not share a map between goroutines without a lock (`sync.Mutex`).

## Common mistakes

- Never running `gofmt` and `go vet`.
- Returning an error without context. Wrap it with `%w`.
- Opening a file and forgetting `defer f.Close()`.
- Putting everything in one giant function.
- Committing secrets (passwords, tokens) to GitHub.

## Key points

- `gofmt`, `go vet`, `go test`, `go mod tidy` are your four daily commands.
- Wrap errors with `%w` and check them with `errors.Is`.
- Use `defer` to close files and release locks.
- Table-driven tests are the standard way to test in Go.
- Keep secrets in environment variables.

## Practice questions

1. Which command formats all Go files in a folder?
2. What must a test file name end with?
3. What does `%w` do in `fmt.Errorf`?
4. Why should `defer f.Close()` come right after the error check?
5. Where should a password be stored?

<details>
<summary>Show answers</summary>

1. `gofmt -w .`
2. `_test.go` (for example `main_test.go`).
3. It wraps the original error inside a new message, so `errors.Is` can still find the original error.
4. Once you know the file opened successfully, `defer` guarantees it is closed when the function ends, even if something fails later.
5. In an environment variable (read with `os.Getenv`), never inside the source code.

</details>
