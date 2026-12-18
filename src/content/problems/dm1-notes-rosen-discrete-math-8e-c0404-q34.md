---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q34"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 34
question_label: "5.4 #16"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 8
    id: dm1-notes-rosen-discrete-math-8e-c0404-q26

---

## Problem

16. Prove that the recursive algorithm for finding the sum of the first $n$ positive integers you found in Exercise 8 is correct.

## Hint

Induct on $n$, using $S(n) = S(n-1) + n$ for the sum $S(n)$ of the first $n$ positive integers.

## Solution

The algorithm from Exercise 8 is

```
procedure sum(n: positive integer)
    if n = 1 then return 1
    else return n + sum(n - 1)
```

Let $S(n) = 1 + 2 + \dots + n$. Prove `sum(n)` returns $S(n)$ by induction on $n$.

**Basis step.** $n = 1$: the algorithm returns $1 = S(1)$.

**Inductive step.** Assume `sum(k)` returns $S(k)$ for some $k \ge 1$. For input $k+1$ the algorithm returns
$$(k+1) + \text{sum}(k) = (k+1) + S(k) = (k+1) + (1 + \dots + k) = S(k+1)$$
by the inductive hypothesis.

By mathematical induction, the algorithm is correct for every positive integer $n$.
