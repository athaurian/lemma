---
id: dm1-notes-rosen-discrete-math-8e-c0404-q39
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 39
question_label: '5.4 #21'
points: null
language: en
topics:
- mathematical-induction
- strong-induction
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q40
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q40
references:
  - kind: problem
    label: Exercise 7
    id: dm1-notes-rosen-discrete-math-8e-c0404-q25

---

## Problem

21. Prove that the recursive algorithm that you found in Exercise 7 is correct.

## Hint

Induct on $n$. The algorithm returns $x + \text{mult}(n-1, x)$.

## Solution

The algorithm from Exercise 7 is

```
procedure mult(n: positive integer, x: integer)
    if n = 1 then return x
    else return x + mult(n - 1, x)
```

Prove by induction on $n$ that `mult(n, x)` returns $nx$.

**Basis step.** $n = 1$: the algorithm returns $x = 1 \cdot x$.

**Inductive step.** Assume `mult(k, x)` returns $kx$. For input $k+1$ the algorithm returns
$$x + \text{mult}(k, x) = x + kx = (k+1)x$$
by the inductive hypothesis.

By mathematical induction, `mult(n, x)` returns $nx$ for every positive integer $n$.
