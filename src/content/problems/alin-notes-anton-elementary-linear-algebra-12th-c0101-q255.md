---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q255"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q255.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

Find the determinant of the following matrix.

$$\begin{bmatrix} a & b & b & b \\ b & a & b & b \\ b & b & a & b \\ b & b & b & a \end{bmatrix}$$

## Hint

Add columns 2, 3 and 4 to column 1, factor out the common entry, then subtract row 1 from the other rows.

## Solution

Let $A$ be the given matrix and apply $C_{1} \leftarrow C_{1} + C_{2} + C_{3} + C_{4}$. The first column becomes $(a+3b, a+3b, a+3b, a+3b)^{T}$, so

$$\det(A) = (a+3b)\begin{vmatrix} 1 & b & b & b \\ 1 & a & b & b \\ 1 & b & a & b \\ 1 & b & b & a \end{vmatrix}.$$

Apply $R_{2} \leftarrow R_{2} - R_{1}$, $R_{3} \leftarrow R_{3} - R_{1}$ and $R_{4} \leftarrow R_{4} - R_{1}$:

$$= (a+3b)\begin{vmatrix} 1 & b & b & b \\ 0 & a-b & 0 & 0 \\ 0 & 0 & a-b & 0 \\ 0 & 0 & 0 & a-b \end{vmatrix} = (a+3b)(a-b)^{3}.$$

Column and row additions do not change the determinant, so $\det(A) = (a+3b)(a-b)^{3}$.
