---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q179.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–16, use what you have learned in this section about multiplying by diagonal matrices to compute the product by inspection.

16. (a) $\begin{bmatrix}u&v\\w&x\\y&z\end{bmatrix}\begin{bmatrix}a&0\\0&b\end{bmatrix}$ (b) $\begin{bmatrix}a&0&0\\0&b&0\\0&0&c\end{bmatrix}\begin{bmatrix}r&s&t\\u&v&w\\x&y&z\end{bmatrix}$

## Hint

A diagonal factor on the left scales rows, and a diagonal factor on the right scales columns.

## Solution

(a) The diagonal matrix on the right multiplies the columns of the first factor by $a$ and $b$:

$$\begin{bmatrix}u&v\\w&x\\y&z\end{bmatrix}\begin{bmatrix}a&0\\0&b\end{bmatrix}=\begin{bmatrix}au&bv\\aw&bx\\ay&bz\end{bmatrix}$$

(b) The diagonal matrix on the left multiplies the rows of the second factor by $a$, $b$ and $c$:

$$\begin{bmatrix}a&0&0\\0&b&0\\0&0&c\end{bmatrix}\begin{bmatrix}r&s&t\\u&v&w\\x&y&z\end{bmatrix}=\begin{bmatrix}ar&as&at\\bu&bv&bw\\cx&cy&cz\end{bmatrix}$$
