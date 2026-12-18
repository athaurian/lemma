---
id: dm1-notes-rosen-discrete-math-8e-c0404-q47
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 47
question_label: '5.4 #29'
points: null
language: en
topics:
- functions-and-sequences
- strong-induction
difficulty: 1
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q50
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q50
---

## Problem

29. Devise a recursive algorithm to find the $n$th term of the sequence defined by $a_0 = 1$, $a_1 = 2$, and $a_n = a_{n-1} \cdot a_{n-2}$, for $n = 2, 3, 4, \dots$.

## Hint

Translate the two initial conditions and the recurrence directly into a procedure.

## Solution

```
procedure a(n: nonnegative integer)
    if n = 0 then return 1
    else if n = 1 then return 2
    else return a(n - 1) * a(n - 2)
```

The two initial conditions are the basis cases, and the recursive step is exactly $a_n = a_{n-1} \cdot a_{n-2}$.
