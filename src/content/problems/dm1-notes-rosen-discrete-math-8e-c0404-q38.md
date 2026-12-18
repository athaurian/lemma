---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q38"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 38
question_label: "5.4 #20"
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
    label: Exercise 17
    id: dm1-notes-rosen-discrete-math-8e-c0404-q35

---

## Problem

20. Prove that the algorithm you devised in Exercise 17 is correct.

## Hint

Use strong induction on $y$. In the even case $xy = 2(x(y/2))$, and in the odd case $xy = 2(x\lfloor y/2 \rfloor) + x$.

## Solution

The algorithm from Exercise 17 is

```
procedure multiply(x, y: nonnegative integers)
    if y = 0 then return 0
    else if y is even then
        return 2 * multiply(x, y / 2)
    else
        return 2 * multiply(x, (y - 1) / 2) + x
```

Prove by strong induction on $y$ that `multiply(x, y)` returns $xy$ for every $x \ge 0$.

**Basis step.** $y = 0$: the algorithm returns $0 = x \cdot 0$.

**Inductive step.** Let $y > 0$ and assume the claim for all $y' < y$.

- If $y$ is even, the algorithm returns $2 \cdot \text{multiply}(x, y/2)$. Since $y/2 < y$, the inductive hypothesis gives $2 \cdot (x(y/2)) = xy$.
- If $y$ is odd, the algorithm returns $2 \cdot \text{multiply}(x, \lfloor y/2 \rfloor) + x$. Since $\lfloor y/2 \rfloor < y$, the inductive hypothesis gives $2x\lfloor y/2 \rfloor + x = x(2\lfloor y/2 \rfloor + 1) = xy$.

In both cases the returned value is $xy$, so the algorithm is correct by strong induction.
