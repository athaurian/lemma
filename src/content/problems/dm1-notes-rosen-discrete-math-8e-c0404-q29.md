---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q29"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 29
question_label: "5.4 #11"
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

11. Give a recursive algorithm for finding the minimum of a finite set of integers, making use of the fact that the minimum of $n$ integers is the smaller of the last integer in the list and the minimum of the first $n-1$ integers in the list.

## Hint

This is the same recursion as for the maximum, with `min` in place of `max`.

## Solution

```
procedure minimum(a1, ..., an: integers, n >= 1)
    if n = 1 then return a1
    else return min(minimum(a1, ..., a_{n-1}), an)

procedure min(x, y: integers)
    if x <= y then return x
    else return y
```

The basis case is correct because the only element is the minimum. For $n > 1$, by the inductive hypothesis `minimum(a1, ..., a_{n-1})` is the minimum of the first $n-1$ integers, so the smaller of it and $a_n$ is the minimum of all $n$ integers.
