---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q58"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 58
question_label: "5.4 #40"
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
references:
  - kind: problem
    label: Exercise 38
    id: dm1-notes-rosen-discrete-math-8e-c0404-q56

---

## Problem

40. Prove that the recursive algorithm for finding the concatenation of $i$ copies of a bit string that you gave in Exercise 38 is correct.

## Hint

Induct on $i$, using $w^{i+1} = w \cdot w^i$.

## Solution

The algorithm from Exercise 38 is

```
procedure repeat(w: bit string, i: nonnegative integer)
    if i = 0 then return λ
    else return w , repeat(w, i - 1)
```

Prove by induction on $i$ that `repeat(w, i)` returns $w^i$.

**Basis step.** $i = 0$: the algorithm returns $\lambda = w^0$.

**Inductive step.** Assume `repeat(w, i)` returns $w^i$. Then
$$\text{repeat}(w, i+1) = w \cdot \text{repeat}(w, i) = w \cdot w^i = w^{i+1}$$
by the inductive hypothesis.

By mathematical induction the algorithm is correct for every $i \ge 0$.
