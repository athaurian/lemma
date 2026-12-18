---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q44"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 44
question_label: "5.4 #26 (∗)"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 24
    id: dm1-notes-rosen-discrete-math-8e-c0404-q42

---

## Problem

∗26. Use the algorithm in Exercise 24 to devise an algorithm for evaluating $a^n$ when $n$ is a nonnegative integer. [Hint: Use the binary expansion of $n$.]

## Hint

Read the binary expansion of $n$ from the top bit down. Square at each step, and multiply by $a$ when the current bit is $1$.

## Solution

```
procedure fast_power(a: real number, n: nonnegative integer)
    if n = 0 then return 1
    else if n is even then
        return (fast_power(a, n / 2))^2
    else
        return a * (fast_power(a, (n - 1) / 2))^2
```

Justification: if $n = 2k$ then $a^n = (a^k)^2$, and if $n = 2k+1$ then $a^n = a \cdot (a^k)^2$. The exponent is halved at each call, which corresponds to processing one bit of the binary expansion of $n$: squaring shifts to the next bit and the factor $a$ handles a $1$ bit. The recursion terminates at $n = 0$.
