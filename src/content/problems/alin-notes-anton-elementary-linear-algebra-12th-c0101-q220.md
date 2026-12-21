---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q220"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q220.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

T1. (a) Use the determinant capability of your technology utility to find the determinant of the matrix

$$A = \begin{bmatrix} 4.2 & -1.3 & 1.1 & 6.0 \\ 0.0 & 0.0 & -3.2 & 3.4 \\ 4.5 & 1.3 & 0.0 & 14.8 \\ 4.7 & 1.0 & 3.4 & 2.3 \end{bmatrix}.$$

(b) Compare the result obtained in part (a) to that obtained by a cofactor expansion along the second row of $A$.

## Hint

In part (b) only the two nonzero entries of the second row contribute, so two $3 \times 3$ minors decide the result.

## Solution

(a) A computer algebra system gives

$$\det(A) = -\frac{1556149}{5000} = -311.2298.$$

(b) The second row is $(0,\ 0,\ -3.2,\ 3.4)$. Expanding along it,

$$\begin{aligned} \det(A) &= (-3.2)(-1)^{2+3} M_{23} + 3.4(-1)^{2+4} M_{24} \\ &= 3.2 M_{23} + 3.4 M_{24}. \end{aligned}$$

The two minors are

$$M_{23} = \begin{vmatrix} 4.2 & -1.3 & 6.0 \\ 4.5 & 1.3 & 14.8 \\ 4.7 & 1.0 & 2.3 \end{vmatrix} = -136.235,$$

$$M_{24} = \begin{vmatrix} 4.2 & -1.3 & 1.1 \\ 4.5 & 1.3 & 0.0 \\ 4.7 & 1.0 & 3.4 \end{vmatrix} = 36.683.$$

Hence

$$\det(A) = 3.2(-136.235) + 3.4(36.683) = -435.952 + 124.7222 = -311.2298,$$

which agrees exactly with the value from part (a).
