---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q36"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 36
question_label: "5.4 #18"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

18. Prove that Algorithm 1 for computing $n!$ when $n$ is a nonnegative integer is correct.

## Hint

Induct on $n$, using $n! = n \cdot (n-1)!$ for $n \ge 1$.

## Solution

Algorithm 1 is

```
procedure factorial(n: nonnegative integer)
    if n = 0 then return 1
    else return n * factorial(n - 1)
```

Prove by induction on $n$ that `factorial(n)` returns $n!$.

**Basis step.** $n = 0$: the algorithm returns $1 = 0!$.

**Inductive step.** Assume `factorial(k)` returns $k!$. For input $k+1 \ge 1$ the algorithm returns
$$(k+1) \cdot \text{factorial}(k) = (k+1) \cdot k! = (k+1)!$$
by the inductive hypothesis.

By mathematical induction, Algorithm 1 computes $n!$ for every nonnegative integer $n$.
