---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 186
question_label: "8.4 Exercise 4"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q186.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 498 / book p. 484)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : \mathbb{R}^{2} \to \mathbb{R}^{2}$ be the linear operator defined by
$$T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} x_1 - x_2 \\ x_1 + x_2 \end{bmatrix},$$
and let $B = \{\mathbf{u}_1, \mathbf{u}_2\}$ be the basis for which
$$\mathbf{u}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad \text{and} \quad \mathbf{u}_2 = \begin{bmatrix} -1 \\ 0 \end{bmatrix}.$$
a. Find $[T]_B$.

b. Verify that Formula (8) holds for every vector $\mathbf{x}$ in $\mathbb{R}^{2}$.

## Hint

Write each $T(\mathbf{u}_j)$ as a combination of $\mathbf{u}_1$ and $\mathbf{u}_2$ to get the columns.

## Solution

**a.** $T(\mathbf{u}_1) = (0, 2) = 2\mathbf{u}_1 + 2\mathbf{u}_2$ and $T(\mathbf{u}_2) = (-1,-1) = -1\mathbf{u}_1 + 0\mathbf{u}_2$, so
$$[T]_B = \begin{bmatrix} 2 & -1 \\ 2 & 0 \end{bmatrix}.$$

**b.** For $\mathbf{x} = (x_1, x_2)$ we have $[\mathbf{x}]_B = (x_2,\ x_2-x_1)^{T}$ and
$$[T]_B[\mathbf{x}]_B = (2x_2-(x_2-x_1),\ 2x_2)^{T} = (x_1+x_2,\ 2x_2)^{T}.$$
On the other hand $T(\mathbf{x}) = (x_1-x_2,\ x_1+x_2)$, whose $B$-coordinates are $(x_1+x_2,\ (x_1+x_2)-(x_1-x_2)) = (x_1+x_2,\ 2x_2)$, the same vector.
