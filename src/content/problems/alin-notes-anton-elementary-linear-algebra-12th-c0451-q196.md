---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 196
question_label: "8.4 Exercise 14"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q196.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$ be a basis for a vector space $V$. Find the matrix with respect to $B$ for the linear operator $T : V \to V$ defined by $T(\mathbf{v}_1) = \mathbf{v}_2$, $T(\mathbf{v}_2) = \mathbf{v}_3$, $T(\mathbf{v}_3) = \mathbf{v}_4$, $T(\mathbf{v}_4) = \mathbf{v}_1$.

## Hint

Each column is the $B$-coordinate vector of the image of the corresponding basis vector.

## Solution

$[T(\mathbf{v}_1)]_B = (0,1,0,0)$, $[T(\mathbf{v}_2)]_B = (0,0,1,0)$, $[T(\mathbf{v}_3)]_B = (0,0,0,1)$, $[T(\mathbf{v}_4)]_B = (1,0,0,0)$, so
$$[T]_B = \begin{bmatrix} 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}.$$
