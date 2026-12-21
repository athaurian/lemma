---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 57
question_label: "7.1 Exercise 8"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q57.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by the orthogonal matrix in Exercise 6. Find $T_A(\mathbf{x})$ for the vector $\mathbf{x} = (0, 1, 4)$, and confirm $\|T_A(\mathbf{x})\| = \|\mathbf{x}\|$ relative to the Euclidean inner product on $\mathbb{R}^3$.

## Hint

Multiply $\mathbf{x}$ by the orthogonal matrix from Exercise 6, then compare the squares of the two norms. Orthogonality guarantees the two values agree.

## Solution

With $A = \begin{bmatrix} 1/3 & 2/3 & 2/3 \\ 2/3 & -2/3 & 1/3 \\ -2/3 & -1/3 & 2/3 \end{bmatrix}$,
$$T_A(\mathbf{x}) = A\mathbf{x} = \begin{bmatrix} 10/3 \\ 2/3 \\ 7/3 \end{bmatrix}.$$
Now $\|\mathbf{x}\|^2 = 0+1+16 = 17$, and
$$\|T_A(\mathbf{x})\|^2 = \frac{100}{9}+\frac{4}{9}+\frac{49}{9} = \frac{153}{9} = 17.$$
Both norms equal $\sqrt{17}$.
