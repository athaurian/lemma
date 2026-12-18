---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q28"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 28
question_label: "5.4 #10"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)"
rubric_files: []
has_diagram: false
---

## Problem

10. Give a recursive algorithm for finding the maximum of a finite set of integers, making use of the fact that the maximum of $n$ integers is the larger of the last integer in the list and the maximum of the first $n-1$ integers in the list.

## Hint

Strip off the last element and take the larger of it and the maximum of the rest, with a one-element list as the basis case.

## Solution

```
procedure maximum(a1, ..., an: integers, n >= 1)
    if n = 1 then return a1
    else return max(maximum(a1, ..., a_{n-1}), an)

procedure max(x, y: integers)
    if x >= y then return x
    else return y
```

The basis case is correct because the only element is the maximum. For $n > 1$, by the inductive hypothesis `maximum(a1, ..., a_{n-1})` is the maximum of the first $n-1$ integers, so the larger of it and $a_n$ is the maximum of all $n$ integers.
