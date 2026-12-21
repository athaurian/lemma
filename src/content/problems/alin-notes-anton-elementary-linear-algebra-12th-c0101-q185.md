---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q185.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 13"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q179"
    excerpt: '$A = \begin{bmatrix} 3 & 0 & 0 \\ 2 & -1 & 5 \\ 1 & 9 & -4 \end{bmatrix}$'
has_diagram: false
---

## Problem

Evaluate the determinant in Exercise 13 by a cofactor expansion along

(a) the first row.

(b) the first column.

(c) the second row.

(d) the second column.

(e) the third row.

(f) the third column.

## Hint

For $A = \begin{bmatrix} 3 & 0 & 0 \\ 2 & -1 & 5 \\ 1 & 9 & -4 \end{bmatrix}$ use $C_{ij} = (-1)^{i+j} M_{ij}$. Every expansion must give the same number.

## Solution

For $A = \begin{bmatrix} 3 & 0 & 0 \\ 2 & -1 & 5 \\ 1 & 9 & -4 \end{bmatrix}$ the cofactors are

$$C_{11} = -41, \quad C_{12} = 13, \quad C_{13} = 19, \quad C_{21} = 0, \quad C_{22} = -12, \quad C_{23} = -27, \quad C_{31} = 0, \quad C_{32} = -15, \quad C_{33} = -3.$$

For example, $C_{11} = \begin{vmatrix} -1 & 5 \\ 9 & -4 \end{vmatrix} = 4 - 45 = -41$ and $C_{12} = -\begin{vmatrix} 2 & 5 \\ 1 & -4 \end{vmatrix} = -(-8 - 5) = 13$.

(a) First row: $3(-41) + 0(13) + 0(19) = -123$.

(b) First column: $3(-41) + 2(0) + 1(0) = -123$.

(c) Second row: $2(0) + (-1)(-12) + 5(-27) = 12 - 135 = -123$.

(d) Second column: $0(13) + (-1)(-12) + 9(-15) = 12 - 135 = -123$.

(e) Third row: $1(0) + 9(-15) + (-4)(-3) = -135 + 12 = -123$.

(f) Third column: $0(19) + 5(-27) + (-4)(-3) = -135 + 12 = -123$.

All six expansions give $-123$.
