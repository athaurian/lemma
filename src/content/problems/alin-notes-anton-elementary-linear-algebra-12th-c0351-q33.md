---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 33
question_label: "Chapter 5 Supplementary Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q30"
    excerpt: "Cayley–Hamilton Theorem: a square matrix satisfies its characteristic equation."
  - kind: problem
    label: "Exercise 9"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q32"
    excerpt: "Use the Cayley–Hamilton Theorem to express powers of $A$ in terms of lower powers."
has_diagram: false
has_illegible: false
---

## Problem

Use the method of the preceding exercise to calculate $A^3$ and $A^4$ for

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & -3 & 3 \end{bmatrix}$$

## Hint

The characteristic equation is $(\lambda - 1)^3 = 0$, so $\lambda^3 - 3\lambda^2 + 3\lambda - 1 = 0$ and $A^3 = 3A^2 - 3A + I$.

## Solution

The characteristic polynomial is $\lambda^3 - 3\lambda^2 + 3\lambda - 1 = (\lambda-1)^3$, so Cayley–Hamilton gives

$$A^3 - 3A^2 + 3A - I = 0 \implies A^3 = 3A^2 - 3A + I.$$

First $A^2 = \begin{bmatrix} 0 & 0 & 1 \\ 1 & -3 & 3 \\ 3 & -8 & 6 \end{bmatrix}$, hence

$$A^3 = 3A^2 - 3A + I = \begin{bmatrix} 1 & -3 & 3 \\ 3 & -8 & 6 \\ 6 & -15 & 10 \end{bmatrix}$$

Multiplying $A^3 = 3A^2 - 3A + I$ by $A$ gives $A^4 = 3A^3 - 3A^2 + A$, and substituting $A^3$:

$$A^4 = 6A^2 - 8A + 3I = \begin{bmatrix} 3 & -8 & 6 \\ 6 & -15 & 10 \\ 10 & -24 & 15 \end{bmatrix}$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q33.py` compares the reductions with the direct matrix powers.
