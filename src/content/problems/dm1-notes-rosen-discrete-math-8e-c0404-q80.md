---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q80"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 80
question_label: "5.5 #7"
points: null
language: "en"
topics:
  - "proof-methods"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
---

## Problem

7. Use a loop invariant to prove that the following program segment for computing the $n$th power, where $n$ is a positive integer, of a real number $x$ is correct.

```
power := 1
i := 1
while i ≤ n
    power := power ∗ x
    i := i + 1
```

## Hint

Try the invariant $p$: $\text{power} = x^{i-1}$ and $i \le n+1$.

## Solution

Take $p$: $\text{power} = x^{i-1} \wedge i \le n+1$.

- **Initialization.** Before the loop, $\text{power} = 1 = x^0 = x^{i-1}$ with $i = 1$, and $1 \le n+1$ because $n \ge 1$. So $p$ holds.
- **Maintenance.** Suppose $p$ holds and $i \le n$, so the loop body executes. After `power := power * x` we have $\text{power} = x^i$, and after `i := i + 1` the new value $i' = i+1$ satisfies $\text{power} = x^{i'-1}$. Also $i' = i+1 \le n+1$. So $p$ holds again.
- **Termination.** The loop stops when $i > n$. Since $i$ increases by $1$ from $1$ and $i \le n+1$ is invariant, at termination $i = n+1$, and then $\text{power} = x^{i-1} = x^n$.

So the segment terminates with $\text{power} = x^n$, as required.
