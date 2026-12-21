---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q170.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 138)"
rubric_files: []
has_diagram: false
---

## Problem

Let

$$A = \begin{bmatrix} 2 & 3 & -1 & 1 \\ -3 & 2 & 0 & 3 \\ 3 & -2 & 1 & 0 \\ 3 & -2 & 1 & 4 \end{bmatrix}.$$

Find

(a) $M_{32}$ and $C_{32}$.
(b) $M_{44}$ and $C_{44}$.
(c) $M_{41}$ and $C_{41}$.
(d) $M_{24}$ and $C_{24}$.

## Hint

Deleting one row and one column of a $4 \times 4$ matrix produces a $3 \times 3$ determinant, and $C_{ij} = (-1)^{i+j} M_{ij}$.

## Solution

(a) Delete row 3 and column 2:

$$M_{32} = \begin{vmatrix} 2 & -1 & 1 \\ -3 & 0 & 3 \\ 3 & 1 & 4 \end{vmatrix} = 2(-3) + 1(-21) + 1(-3) = -30, \qquad C_{32} = (-1)^{3+2} M_{32} = 30.$$

(b) Delete row 4 and column 4:

$$M_{44} = \begin{vmatrix} 2 & 3 & -1 \\ -3 & 2 & 0 \\ 3 & -2 & 1 \end{vmatrix} = 2(2) - 3(-3) - 1(0) = 13, \qquad C_{44} = (-1)^{4+4} M_{44} = 13.$$

(c) Delete row 4 and column 1:

$$M_{41} = \begin{vmatrix} 3 & -1 & 1 \\ 2 & 0 & 3 \\ -2 & 1 & 0 \end{vmatrix} = 3(-3) + 1(6) + 1(2) = -1, \qquad C_{41} = (-1)^{4+1} M_{41} = 1.$$

(d) Delete row 2 and column 4. Rows 2 and 3 of the remaining matrix are both $(3, -2, 1)$, so

$$M_{24} = \begin{vmatrix} 2 & 3 & -1 \\ 3 & -2 & 1 \\ 3 & -2 & 1 \end{vmatrix} = 0, \qquad C_{24} = (-1)^{2+4} M_{24} = 0.$$
