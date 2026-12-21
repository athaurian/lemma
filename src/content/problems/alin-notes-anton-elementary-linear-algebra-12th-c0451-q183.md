---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 183
question_label: "8.4 Exercise 1"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q183.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 498 / book p. 484)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_3$ be the linear transformation defined by $T(p(x)) = xp(x)$.

a. Find the matrix for $T$ relative to the standard bases $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ and $B' = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$, where
$$\mathbf{u}_1 = 1, \ \mathbf{u}_2 = x, \ \mathbf{u}_3 = x^{2}, \qquad \mathbf{v}_1 = 1, \ \mathbf{v}_2 = x, \ \mathbf{v}_3 = x^{2}, \ \mathbf{v}_4 = x^{3}.$$

b. Verify that the matrix $[T]_{B',B}$ obtained in part (a) satisfies Formula (5) for every vector $\mathbf{x} = c_0+c_1x+c_2x^{2}$ in $P_2$.

## Hint

The columns of $[T]_{B',B}$ are the coordinate vectors $[T(\mathbf{u}_j)]_{B'}$.

## Solution

**a.** $T(1) = x$, $T(x) = x^{2}$, $T(x^{2}) = x^{3}$, so
$$[T]_{B',B} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

**b.** For $\mathbf{x} = c_0+c_1x+c_2x^{2}$ we have $[\mathbf{x}]_B = (c_0, c_1, c_2)^{T}$ and
$$[T]_{B',B}[\mathbf{x}]_B = (0, c_0, c_1, c_2)^{T},$$
which is exactly the coordinate vector of $T(\mathbf{x}) = c_0x + c_1x^{2} + c_2x^{3}$ relative to $B'$.
