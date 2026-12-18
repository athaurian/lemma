---
id: dm1-notes-rosen-discrete-math-8e-c0404-q48
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 48
question_label: '5.4 #30'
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
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q51
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q51
references:
  - kind: problem
    label: Exercise 29
    id: dm1-notes-rosen-discrete-math-8e-c0404-q47

---

## Problem

30. Devise an iterative algorithm to find the $n$th term of the sequence defined in Exercise 29.

## Hint

Keep the last two terms and slide the window forward.

## Solution

```
procedure iterative_a(n: nonnegative integer)
    if n = 0 then return 1
    else
        x := 1        // a_0
        y := 2        // a_1
        for i := 2 to n
            z := x * y
            x := y
            y := z
        return y
```

At the start of pass $i$ the variables hold $x = a_{i-2}$ and $y = a_{i-1}$, so $z = a_i$. After the pass $x = a_{i-1}$ and $y = a_i$, which restores the invariant. After $n-1$ passes $y = a_n$.
