---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q60.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Reduce
$$\begin{bmatrix} 2 & 1 & 3 \\ 0 & -2 & -29 \\ 3 & 4 & 5 \end{bmatrix}$$
to reduced row echelon form without introducing fractions at any intermediate stage.

## Hint

Use integer row operations of the form $R_i \leftarrow mR_i + nR_j$ to clear entries, and postpone the divisions that produce leading 1's until the very end.

## Solution

Write $R_1, R_2, R_3$ for the rows.

$$\begin{bmatrix} 2 & 1 & 3 \\ 0 & -2 & -29 \\ 3 & 4 & 5 \end{bmatrix}$$

1. $R_3 \leftarrow 2R_3 - 3R_1$:
$$\begin{bmatrix} 2 & 1 & 3 \\ 0 & -2 & -29 \\ 0 & 5 & 1 \end{bmatrix}$$

2. $R_1 \leftarrow R_1 - 3R_3$:
$$\begin{bmatrix} 2 & -14 & 0 \\ 0 & -2 & -29 \\ 0 & 5 & 1 \end{bmatrix}$$

3. $R_3 \leftarrow 2R_3 + 5R_2$:
$$\begin{bmatrix} 2 & -14 & 0 \\ 0 & -2 & -29 \\ 0 & 0 & -143 \end{bmatrix}$$

4. $R_1 \leftarrow R_1 - 7R_2$:
$$\begin{bmatrix} 2 & 0 & 203 \\ 0 & -2 & -29 \\ 0 & 0 & -143 \end{bmatrix}$$

5. $R_1 \leftarrow 143R_1 + 203R_3$:
$$\begin{bmatrix} 286 & 0 & 0 \\ 0 & -2 & -29 \\ 0 & 0 & -143 \end{bmatrix}$$

6. $R_2 \leftarrow 143R_2 - 29R_3$:
$$\begin{bmatrix} 286 & 0 & 0 \\ 0 & -286 & 0 \\ 0 & 0 & -143 \end{bmatrix}$$

7. Finally divide each row by its pivot: $R_1 \leftarrow \frac{R_1}{286}$, $R_2 \leftarrow -\frac{R_2}{286}$, $R_3 \leftarrow -\frac{R_3}{143}$:
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

Every intermediate matrix has integer entries, and the final matrix is the reduced row echelon form.
