---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 117
question_label: "8.2 Exercise 13"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q117.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, use Theorem 8.2.3 to determine whether multiplication by $A$ is one-to-one, onto, both, or neither. Justify your answer.

a. $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 3 & 1 & 1 \\ 1 & 3 & 1 & 0 \end{bmatrix}$

c. $A = \begin{bmatrix} 5 & 4 \\ 1 & 1 \end{bmatrix}$

d. $A = \begin{bmatrix} 6 & -3 & 1 \\ 8 & -4 & 3 \end{bmatrix}$

## Hint

Theorem 8.2.3: one-to-one iff the columns are independent, onto iff the columns span the codomain.

## Solution

**a.** $\det A = 0$, so the columns are dependent and do not span $\mathbb{R}^{2}$. **Neither.**

**b.** $A$ is $2 \times 4$ with two independent rows, so its columns span $\mathbb{R}^{2}$ but are dependent. **Onto, not one-to-one.**

**c.** $\det A = 5-4 = 1 \neq 0$, so the columns are independent and span $\mathbb{R}^{2}$. **Both.**

**d.** $A$ is $2 \times 3$ with rank $2$ (the rows are independent), so the columns span $\mathbb{R}^{2}$ but are dependent. **Onto, not one-to-one.**
