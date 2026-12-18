---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q41"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 41
question_label: "5.4 #23"
points: null
language: "en"
topics:
  - "strong-induction"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

23. Devise a recursive algorithm for computing $n^2$ where $n$ is a nonnegative integer, using the fact that $(n+1)^2 = n^2 + 2n + 1$. Then prove that this algorithm is correct.

## Hint

Rewrite the identity as $n^2 = (n-1)^2 + 2(n-1) + 1$ for $n \ge 1$.

## Solution

```
procedure square(n: nonnegative integer)
    if n = 0 then return 0
    else return square(n - 1) + 2(n - 1) + 1
```

**Correctness.** Prove by induction on $n$ that `square(n)` returns $n^2$.

Basis step: `square(0)` returns $0 = 0^2$.

Inductive step: assume `square(k)` returns $k^2$. Then
$$\text{square}(k+1) = \text{square}(k) + 2k + 1 = k^2 + 2k + 1 = (k+1)^2$$
by the inductive hypothesis. By mathematical induction the algorithm is correct for every $n \ge 0$.
