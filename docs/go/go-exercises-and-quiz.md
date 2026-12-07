---
title: Go Exercises and Quiz
sidebar_position: 91
---

# Go Exercises and Quiz

## What you will learn

- How to practise Go step by step, from easy to harder
- How to check your own answers
- A 10 question quiz to test what you know

:::tip
Try every exercise yourself first. Open the answer only after you have tried. Run each program with `go run .` inside a folder that has a `go.mod` file.
:::

## 1. Theory: how to practise

1. Read the task slowly.
2. Write the code in `main.go`.
3. Run it and compare your output with the expected output.
4. If you get a compile error, read the message. Go error messages tell you the file and the line.

## 2. Practical exercises

### Exercise 1: Even or odd

Write a function `isEven(n int) bool`. Print the result for the numbers 1 to 5.

<details>
<summary>Show answer</summary>

```go
package main

import "fmt"

func isEven(n int) bool {
	return n%2 == 0
}

func main() {
	for i := 1; i <= 5; i++ {
		fmt.Println(i, isEven(i))
	}
}
```

**Output:**

```text
1 false
2 true
3 false
4 true
5 false
```

</details>

### Exercise 2: Count the words

Count how many times each word appears in `"go is fun and go is fast"`.

<details>
<summary>Show answer</summary>

```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	text := "go is fun and go is fast"
	counts := map[string]int{}

	for _, w := range strings.Fields(text) {
		counts[w]++
	}

	fmt.Println(counts)
}
```

**Output:**

```text
map[and:1 fast:1 fun:1 go:2 is:2]
```

`strings.Fields` splits the text at spaces. A missing key in a map starts at 0, so `counts[w]++` works at once.

</details>

### Exercise 3: Reverse a slice

Write a function `reverse(nums []int) []int` that returns a new reversed slice.

<details>
<summary>Show answer</summary>

```go
package main

import "fmt"

func reverse(nums []int) []int {
	out := make([]int, len(nums))
	for i, v := range nums {
		out[len(nums)-1-i] = v
	}
	return out
}

func main() {
	fmt.Println(reverse([]int{1, 2, 3, 4}))
}
```

**Output:**

```text
[4 3 2 1]
```

</details>

### Exercise 4: Bank account

Make a struct `Account` with `Owner` and `Balance`. Add a method `Deposit` and a method `Withdraw`. `Withdraw` must return an error if the balance is too low.

<details>
<summary>Show answer</summary>

```go
package main

import (
	"errors"
	"fmt"
)

type Account struct {
	Owner   string
	Balance float64
}

func (a *Account) Deposit(amount float64) {
	a.Balance += amount
}

func (a *Account) Withdraw(amount float64) error {
	if amount > a.Balance {
		return errors.New("insufficient balance")
	}
	a.Balance -= amount
	return nil
}

func main() {
	acc := Account{Owner: "Ali", Balance: 100}
	acc.Deposit(50)

	if err := acc.Withdraw(500); err != nil {
		fmt.Println("Error:", err)
	}

	_ = acc.Withdraw(30)
	fmt.Println(acc.Owner, acc.Balance)
}
```

**Output:**

```text
Error: insufficient balance
Ali 120
```

The methods use a pointer receiver (`*Account`) because they change the account. `_ =` means "I know it returns an error and I am ignoring it here on purpose".

</details>

### Exercise 5: Grade calculator

Write `grade(marks int) string`: 80 and above is "A", 60 and above is "B", 40 and above is "C", anything lower is "F". Print the grade for 85, 65, 45 and 20.

<details>
<summary>Show answer</summary>

```go
package main

import "fmt"

func grade(marks int) string {
	switch {
	case marks >= 80:
		return "A"
	case marks >= 60:
		return "B"
	case marks >= 40:
		return "C"
	default:
		return "F"
	}
}

func main() {
	fmt.Println(grade(85))
	fmt.Println(grade(65))
	fmt.Println(grade(45))
	fmt.Println(grade(20))
}
```

**Output:**

```text
A
B
C
F
```

A `switch` without a value checks each `case` condition from top to bottom and stops at the first one that is true.

</details>

### Exercise 6: Add numbers with goroutines

Split the slice `1, 2, 3, 4, 5, 6` into two halves. Add each half in its own goroutine and print the total.

<details>
<summary>Show answer</summary>

```go
package main

import "fmt"

func sum(nums []int, ch chan int) {
	total := 0
	for _, n := range nums {
		total += n
	}
	ch <- total
}

func main() {
	nums := []int{1, 2, 3, 4, 5, 6}
	ch := make(chan int)

	go sum(nums[:3], ch)
	go sum(nums[3:], ch)

	a, b := <-ch, <-ch
	fmt.Println(a + b)
}
```

**Output:**

```text
21
```

A **channel** (`chan int`) is a pipe between goroutines. `ch <- total` sends a value and `<-ch` receives one. The program waits at `<-ch` until a value arrives.

</details>

## 3. Quiz (10 questions)

**Q1.** Which command creates a `go.mod` file?

- a) `go new`
- b) `go mod init`
- c) `go start`
- d) `go create`

**Q2.** Which keyword starts a goroutine?

- a) `async`
- b) `thread`
- c) `go`
- d) `spawn`

**Q3.** Where can you use `:=`?

- a) Anywhere in the file
- b) Only inside functions
- c) Only in `main`
- d) Only in structs

**Q4.** What is the zero value of an `int` that you never set?

- a) `nil`
- b) `-1`
- c) `0`
- d) It is a compile error

**Q5.** How do most Go functions report a problem?

- a) They throw an exception
- b) They return an `error` value
- c) They close the program
- d) They print a warning only

**Q6.** What does `defer` do?

- a) Skips a line
- b) Runs the call when the surrounding function ends
- c) Runs the call in the background
- d) Stops the program

**Q7.** Which name is visible to other packages?

- a) `total`
- b) `_total`
- c) `Total`
- d) `total_`

**Q8.** What is the main difference between an array and a slice?

- a) A slice has a fixed size
- b) An array can grow
- c) A slice can grow, an array has a fixed size
- d) There is no difference

**Q9.** What happens if you declare a variable and never use it?

- a) A warning
- b) Nothing
- c) A compile error
- d) A runtime error

**Q10.** How does a type satisfy an interface in Go?

- a) By writing `implements`
- b) By having all the methods of the interface
- c) By inheriting from it
- d) By importing it

<details>
<summary>Show answers</summary>

1. **b**: `go mod init` creates the module file.
2. **c**: `go` before a function call starts a goroutine.
3. **b**: `:=` works only inside functions.
4. **c**: the zero value of `int` is `0`. (For pointers, maps, slices and interfaces it is `nil`.)
5. **b**: functions return an `error` value, and the caller checks it.
6. **b**: `defer` delays a call until the surrounding function returns.
7. **c**: names that start with a capital letter are exported (public).
8. **c**: a slice can grow with `append`; an array has a fixed size.
9. **c**: an unused local variable is a compile error.
10. **b**: Go interfaces are satisfied automatically when the type has all the methods.

**Your score:** 9 to 10 is excellent. 6 to 8 is good, so read the Modern Go page again. Below 6, practise the exercises once more.

</details>

## Key points

- Practise by typing the code yourself.
- Read compile errors calmly. They point to the line.
- Slices, maps, structs, errors and goroutines are the five things to master first.
