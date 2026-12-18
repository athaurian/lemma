---
id: dm1-notes-rosen-discrete-math-8e-c0404-q51
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 51
question_label: '5.4 #33'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q48
references:
  - kind: problem
    label: Exercise 32
    id: dm1-notes-rosen-discrete-math-8e-c0404-q50

---

## Problem

33. Devise an iterative algorithm to find the $n$th term of the sequence defined in Exercise 32.

## Hint

Keep the last three terms in three variables and shift them at each pass.

## Solution

```
procedure iterative_a(n: nonnegative integer)
    if n = 0 then return 1
    else if n = 1 then return 2
    else if n = 2 then return 3
    else
        x := 1        // a_0
        y := 2        // a_1
        z := 3        // a_2
        for i := 3 to n
            w := x + y + z
            x := y
            y := z
            z := w
        return z
```

At the start of pass $i$ we have $x = a_{i-3}$, $y = a_{i-2}$, $z = a_{i-1}$, so $w = a_i$. After the shift $x = a_{i-2}$, $y = a_{i-1}$, $z = a_i$, restoring the invariant. After the loop $z = a_n$.
