---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q153.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-17, determine conditions on the $b_i$'s, if any, in order to guarantee that the linear system is consistent.

17. $$\begin{aligned} x_1 - x_2 + 3x_3 + 2x_4 &= b_1 \\ -2x_1 + x_2 + 5x_3 + x_4 &= b_2 \\ -3x_1 + 2x_2 + 2x_3 - x_4 &= b_3 \\ 4x_1 - 3x_2 + x_3 + 3x_4 &= b_4 \end{aligned}$$

## Hint

Reduce the augmented matrix to echelon form. Every zero row on the left produces one condition on the $b_i$'s.

## Solution

Apply the row operations $R_2+2R_1$, $R_3+3R_1$ and $R_4-4R_1$ to the augmented matrix:
$$\left[\begin{array}{cccc|c}1&-1&3&2&b_1\\-2&1&5&1&b_2\\-3&2&2&-1&b_3\\4&-3&1&3&b_4\end{array}\right]\longrightarrow\left[\begin{array}{cccc|c}1&-1&3&2&b_1\\0&-1&11&5&b_2+2b_1\\0&-1&11&5&b_3+3b_1\\0&1&-11&-5&b_4-4b_1\end{array}\right].$$

Applying $R_3-R_2$ and $R_4+R_2$ gives
$$\longrightarrow\left[\begin{array}{cccc|c}1&-1&3&2&b_1\\0&-1&11&5&b_2+2b_1\\0&0&0&0&b_3-b_2+b_1\\0&0&0&0&b_4+b_2-2b_1\end{array}\right].$$

The coefficient matrix has rank $2$, so the system is consistent exactly when both zero rows have right-hand entry equal to zero:
$$b_1-b_2+b_3=0\qquad\text{and}\qquad -2b_1+b_2+b_4=0.$$
