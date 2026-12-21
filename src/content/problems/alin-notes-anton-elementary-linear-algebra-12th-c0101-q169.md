---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q169.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 138)"
rubric_files: []
has_diagram: false
---

## Problem

Let

$$A = \begin{bmatrix} 4 & -1 & 1 & 6 \\ 0 & 0 & -3 & 3 \\ 4 & 1 & 0 & 14 \\ 4 & 1 & 3 & 2 \end{bmatrix}.$$

Find

(a) $M_{13}$ and $C_{13}$.
(b) $M_{23}$ and $C_{23}$.
(c) $M_{22}$ and $C_{22}$.
(d) $M_{21}$ and $C_{21}$.

## Hint

Deleting one row and one column of a $4 \times 4$ matrix produces a $3 \times 3$ determinant, and $C_{ij} = (-1)^{i+j} M_{ij}$.

## Solution

(a) Delete row 1 and column 3:

$$M_{13} = \begin{vmatrix} 0 & 0 & 3 \\ 4 & 1 & 14 \\ 4 & 1 & 2 \end{vmatrix} = 3 \begin{vmatrix} 4 & 1 \\ 4 & 1 \end{vmatrix} = 0, \qquad C_{13} = (-1)^{1+3} M_{13} = 0.$$

(b) Delete row 2 and column 3:

$$M_{23} = \begin{vmatrix} 4 & -1 & 6 \\ 4 & 1 & 14 \\ 4 & 1 & 2 \end{vmatrix} = 4(-12) + 1(-48) + 6(0) = -96, \qquad C_{23} = (-1)^{2+3} M_{23} = 96.$$

(c) Delete row 2 and column 2:

$$M_{22} = \begin{vmatrix} 4 & 1 & 6 \\ 4 & 0 & 14 \\ 4 & 3 & 2 \end{vmatrix} = 4(-42) - 1(-48) + 6(12) = -48, \qquad C_{22} = (-1)^{2+2} M_{22} = -48.$$

(d) Delete row 2 and column 1:

$$M_{21} = \begin{vmatrix} -1 & 1 & 6 \\ 1 & 0 & 14 \\ 1 & 3 & 2 \end{vmatrix} = -1(-42) - 1(-12) + 6(3) = 72, \qquad C_{21} = (-1)^{2+1} M_{21} = -72.$$
