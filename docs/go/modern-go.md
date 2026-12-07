---
title: Modern Go (Golang) - Theory, Practical and Examples
sidebar_position: 90
---

# Modern Go (Golang)

## What you will learn

- What Go is and why companies use it
- How to install Go and run your first program
- Variables, slices, maps, functions, errors, structs, interfaces
- Goroutines (doing many things at the same time) and generics
- Which "modern" features you get in Go 1.22 and newer

:::info
All examples on this page need **Go 1.22 or newer**. Check your version with `go version`.
:::

## 1. Theory

### What is Go?

Go (also called Golang) is a programming language made at Google. It is:

- **Simple**: the language is small, so it is easy to read and learn.
- **Fast**: Go is compiled. Your code becomes one native program (for example `app.exe` on Windows).
- **Good at doing many things at once**: goroutines and channels are built into the language.
- **Ready for the web**: the standard library can already build web servers, read JSON and more.

Go is used for web servers, APIs, cloud tools (Docker and Kubernetes are written in Go), and command line tools.

### Why "modern" Go?

Older tutorials miss some newer features. Modern Go gives you:

| Feature | Since | What it gives you |
|---|---|---|
| Modules (`go.mod`) | Go 1.11 | Every project has its own dependency list |
| Generics | Go 1.18 | One function that works with many types |
| `slices` and `maps` packages | Go 1.21 | Ready-made sort, search and contains |
| Built-in `min` and `max` | Go 1.21 | Smaller code |
| `for i := range 3` | Go 1.22 | Loop a fixed number of times |
| Safe loop variables | Go 1.22 | Each loop turn has its own copy of the variable |
| Method routing in `net/http` | Go 1.22 | `"GET /tasks/{id}"` without extra libraries |

### How a Go program is built

1. A program lives in a **package**. A runnable program uses `package main`.
2. Execution starts in the function `func main()`.
3. You bring in other code with `import`.
4. Go checks your code very strictly: an unused variable or an unused import is a **compile error**.

## 2. Practical: your first program

Work in the VS Code terminal (PowerShell). Run these commands one by one.

Check that Go is installed:

```powershell
go version
```

Create a folder and go inside it:

```powershell
mkdir hello-go
```

```powershell
cd hello-go
```

Create a module (this makes the `go.mod` file):

```powershell
go mod init hello
```

Create a file named `main.go` and paste this code:

```go
package main

import "fmt"

func main() {
	fmt.Println("Hello, Go!")
}
```

Run it:

```powershell
go run .
```

**Output:**

```text
Hello, Go!
```

To make a real program file (`hello.exe` on Windows):

```powershell
go build -o hello.exe .
```

```powershell
.\hello.exe
```

## 3. Examples

Each example is a complete program. Put the code in `main.go` and run it with `go run .`.

### Example 1: Variables and types

```go
package main

import "fmt"

func main() {
	var name string = "Ali"
	age := 20
	const pi = 3.14

	fmt.Println(name, age, pi)
	fmt.Printf("%T %T %T\n", name, age, pi)
}
```

**Output:**

```text
Ali 20 3.14
string int float64
```

- `var` declares a variable. `:=` declares and sets it in one step (only inside functions).
- `const` is a value that never changes.
- `%T` prints the type.

### Example 2: Slices and maps

```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	nums := []int{5, 2, 8}
	nums = append(nums, 1)
	slices.Sort(nums)
	fmt.Println(nums, len(nums))

	marks := map[string]int{"Ali": 80, "Sara": 92}
	marks["Zain"] = 75
	fmt.Println(marks)

	if m, ok := marks["Sara"]; ok {
		fmt.Println("Sara:", m)
	}

	delete(marks, "Ali")
	fmt.Println(len(marks))
}
```

**Output:**

```text
[1 2 5 8] 4
map[Ali:80 Sara:92 Zain:75]
Sara: 92
2
```

- A **slice** is a list that can grow. `append` adds an item and returns the new slice.
- A **map** stores key and value pairs. `ok` tells you whether the key exists.

### Example 3: Functions and errors

In Go, a function can return more than one value. The last value is often an `error`.

```go
package main

import (
	"errors"
	"fmt"
)

func divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("cannot divide by zero")
	}
	return a / b, nil
}

func main() {
	result, err := divide(10, 4)
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Println("Result:", result)

	_, err = divide(5, 0)
	fmt.Println("Error:", err)
}
```

**Output:**

```text
Result: 2.5
Error: cannot divide by zero
```

Go has no `try` and `catch`. You check `err != nil` after each call that can fail.

### Example 4: Structs, methods and interfaces

```go
package main

import "fmt"

type Shape interface {
	Area() float64
}

type Rectangle struct {
	Width, Height float64
}

type Circle struct {
	Radius float64
}

func (r Rectangle) Area() float64 { return r.Width * r.Height }
func (c Circle) Area() float64    { return 3.14 * c.Radius * c.Radius }

func main() {
	shapes := []Shape{Rectangle{4, 5}, Circle{2}}
	for _, s := range shapes {
		fmt.Printf("%T area = %.2f\n", s, s.Area())
	}
}
```

**Output:**

```text
main.Rectangle area = 20.00
main.Circle area = 12.56
```

- A **struct** groups related data.
- A **method** is a function attached to a type.
- An **interface** is a list of methods. Any type that has those methods fits the interface automatically. You never write "implements".

### Example 5: Goroutines

A goroutine is a very light task that runs at the same time as other code. You start one with the word `go`.

```go
package main

import (
	"fmt"
	"sync"
)

func main() {
	var wg sync.WaitGroup
	results := make([]int, 3)

	for i := range 3 {
		wg.Add(1)
		go func() {
			defer wg.Done()
			results[i] = (i + 1) * 10
		}()
	}

	wg.Wait()
	fmt.Println(results)
}
```

**Output:**

```text
[10 20 30]
```

- `sync.WaitGroup` makes `main` wait until all goroutines finish.
- `for i := range 3` counts 0, 1, 2 (Go 1.22 and newer).
- Each goroutine writes to its own position, so they never fight over the same data.

### Example 6: Generics

A generic function works with many types, and you write it only once.

```go
package main

import "fmt"

func Map[T, U any](items []T, f func(T) U) []U {
	out := make([]U, 0, len(items))
	for _, item := range items {
		out = append(out, f(item))
	}
	return out
}

func main() {
	nums := []int{1, 2, 3}

	squares := Map(nums, func(n int) int { return n * n })
	fmt.Println(squares)

	words := Map(nums, func(n int) string { return fmt.Sprintf("No.%d", n) })
	fmt.Println(words)
}
```

**Output:**

```text
[1 4 9]
[No.1 No.2 No.3]
```

`T` and `U` are placeholders for types. Go works out the real types from the values you pass.

## Common mistakes

- Writing `:=` outside a function. Use `var` there.
- Leaving an unused variable or import. Go refuses to compile.
- Ignoring the `err` value. Always check it.
- Forgetting that `main` can finish before goroutines do. Use `sync.WaitGroup`.

## Key points

- Go is simple, fast and compiled to one program.
- Every project starts with `go mod init`.
- Errors are normal values: check `err != nil`.
- Interfaces are satisfied automatically.
- Goroutines and `sync.WaitGroup` give you easy concurrency.
- Use Go 1.22 or newer for the features on this page.

## Practice questions

1. Which command creates the `go.mod` file?
2. What does `:=` do, and where can you use it?
3. How do you start a goroutine?
4. Why does Go return `error` as a second value instead of using `try` and `catch`?
5. Write a function `add(a, b int) int` and print `add(2, 3)`.

<details>
<summary>Show answers</summary>

1. `go mod init name` (for example `go mod init hello`).
2. It declares a variable and gives it a value in one step. It works only inside functions.
3. Put the word `go` before a function call, for example `go work()`.
4. Go wants errors to be visible and handled at the exact place where they can happen, so the code is easy to follow.
5. Code:

```go
package main

import "fmt"

func add(a, b int) int {
	return a + b
}

func main() {
	fmt.Println(add(2, 3))
}
```

Output: `5`

</details>
