---
title: Common Go Mistakes and How to Fix Them
sidebar_position: 94
---

# Common Go Mistakes

## What you will learn

- The mistakes that beginners make most often in Go
- Why each mistake happens (theory)
- How to see it (practical) and how to fix it (example)

## 1. Theory

Go is strict on purpose. The compiler stops you early, so many bugs never reach your users. But some mistakes compile fine and break only when the program runs. Learn both kinds.

## 2. Practical and examples

### Mistake 1: Writing to a nil map

**Wrong:**

```go
package main

func main() {
	var m map[string]int
	m["a"] = 1
}
```

**Result:**

```text
panic: assignment to entry in nil map
```

**Why:** `var m map[string]int` creates a map that is `nil`. You can read from it, but you cannot write to it.

**Right:**

```go
package main

import "fmt"

func main() {
	m := make(map[string]int)
	m["a"] = 1
	fmt.Println(m)
}
```

**Output:**

```text
map[a:1]
```

### Mistake 2: Unused variable or import

**Wrong:**

```go
package main

import (
	"fmt"
	"os"
)

func main() {
	x := 10
	fmt.Println("Hello")
}
```

**Result:** the program does not compile. The messages look like `declared and not used: x` and `"os" imported and not used`. The exact words depend on your Go version.

**Right:** remove what you do not use, or use it. If you need a value you do not want, write `_ = x`, but removing it is better.

### Mistake 3: Using `:=` outside a function

**Wrong:**

```go
package main

count := 5

func main() {}
```

**Result:**

```text
syntax error: non-declaration statement outside function body
```

**Right:** outside functions use `var`:

```go
package main

var count = 5

func main() {}
```

### Mistake 4: Ignoring errors

**Wrong:**

```go
data, _ := os.ReadFile("settings.json")
```

If the file is missing, `data` is empty and your program continues with wrong data.

**Right:**

```go
data, err := os.ReadFile("settings.json")
if err != nil {
	log.Fatal(err)
}
```

### Mistake 5: `main` ends before the goroutines finish

**Wrong:**

```go
package main

import "fmt"

func main() {
	go fmt.Println("Hello from goroutine")
}
```

**Result:** most of the time nothing is printed, because `main` ends first and the whole program stops.

**Right:**

```go
package main

import (
	"fmt"
	"sync"
)

func main() {
	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		fmt.Println("Hello from goroutine")
	}()
	wg.Wait()
}
```

**Output:**

```text
Hello from goroutine
```

### Mistake 6: Deadlock on a channel

**Wrong:**

```go
package main

func main() {
	ch := make(chan int)
	ch <- 1
}
```

**Result:**

```text
fatal error: all goroutines are asleep - deadlock!
```

**Why:** a normal channel waits until someone receives. Nobody does.

**Right:** use a buffered channel, or receive in another goroutine:

```go
package main

import "fmt"

func main() {
	ch := make(chan int, 1)
	ch <- 1
	fmt.Println(<-ch)
}
```

**Output:**

```text
1
```

### Mistake 7: Two goroutines writing to one map

**Wrong:** many goroutines write to the same map at the same time.

**Result:** `fatal error: concurrent map writes`

**Right:** protect the map with a lock:

```go
package main

import (
	"fmt"
	"sync"
)

func main() {
	var mu sync.Mutex
	var wg sync.WaitGroup
	counts := make(map[int]int)

	for i := 0; i < 5; i++ {
		wg.Add(1)
		go func(n int) {
			defer wg.Done()
			mu.Lock()
			counts[n] = n * n
			mu.Unlock()
		}(i)
	}

	wg.Wait()
	fmt.Println(counts)
}
```

**Output:**

```text
map[0:0 1:1 2:4 3:9 4:16]
```

### Mistake 8: JSON fields that start with a small letter

**Wrong:**

```go
package main

import (
	"encoding/json"
	"fmt"
)

type User struct {
	name string
	Age  int
}

func main() {
	b, _ := json.Marshal(User{"Ali", 20})
	fmt.Println(string(b))
}
```

**Output:**

```text
{"Age":20}
```

**Why:** a field that starts with a small letter is private, so the JSON package cannot see it.

**Right:**

```go
type User struct {
	Name string `json:"name"`
	Age  int    `json:"age"`
}
```

This prints `{"name":"Ali","age":20}`.

### Mistake 9: Slices that share the same memory

```go
package main

import "fmt"

func main() {
	a := []int{1, 2, 3, 4}
	b := a[:2]
	b = append(b, 99)
	fmt.Println(a, b)
}
```

**Output:**

```text
[1 2 99 4] [1 2 99]
```

**Why:** `b` is a window into `a`, and it still has room, so `append` overwrites `a[2]`.

**Right:** make a real copy when you need a separate slice:

```go
b := make([]int, 2)
copy(b, a[:2])
b = append(b, 99)
```

Now `a` stays `[1 2 3 4]`.

### Mistake 10: Forgetting to close a response body

**Wrong:**

```go
resp, err := http.Get("https://example.com")
if err != nil {
	return err
}
// no Close, the connection leaks
```

**Right:**

```go
resp, err := http.Get("https://example.com")
if err != nil {
	return err
}
defer resp.Body.Close()
```

### Mistake 11: `go run main.go` with many files

If your project has `main.go` and `store.go`, then `go run main.go` fails with an error like `undefined: NewStore`.

**Right:**

```powershell
go run .
```

### Mistake 12: Old loop variable advice

Older tutorials warn that goroutines in a `for` loop all see the last value of the loop variable. In **Go 1.22 and newer**, each loop turn has its own variable, so this bug is gone. If your `go.mod` says an older Go version, the old behaviour still applies, so pass the value as an argument as in Mistake 7.

## Key points

- Create maps with `make` or a literal before writing to them.
- Never ignore an `error` without a clear reason.
- Wait for goroutines with `sync.WaitGroup`.
- Protect shared data with `sync.Mutex`.
- Fields must start with a capital letter to appear in JSON.
- Use `go run .` for projects with many files.

## Practice questions

1. What is the result of writing to a nil map?
2. Why does a program with `ch := make(chan int)` and `ch <- 1` deadlock?
3. What does `a := []int{1,2,3}` then `b := a[:2]` share?
4. Why is `{"Age":20}` missing the name in Mistake 8?
5. Fix this line so it does not ignore the error: `f, _ := os.Open("a.txt")`

<details>
<summary>Show answers</summary>

1. A panic: `assignment to entry in nil map`.
2. A normal channel has no space to hold the value, so the send waits for a receiver. There is none, so every goroutine is asleep.
3. They share the same memory. A change through `b` can change `a`.
4. The field `name` starts with a small letter, so it is private and the JSON package skips it.
5. Code:

```go
f, err := os.Open("a.txt")
if err != nil {
	log.Fatal(err)
}
defer f.Close()
```

</details>
