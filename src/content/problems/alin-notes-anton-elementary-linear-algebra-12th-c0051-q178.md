---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q178.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–16, use what you have learned in this section about multiplying by diagonal matrices to compute the product by inspection.

15. (a) $\begin{bmatrix}a&0&0\\0&b&0\\0&0&c\end{bmatrix}\begin{bmatrix}u&v\\w&x\\y&z\end{bmatrix}$ (b) $\begin{bmatrix}r&s&t\\u&v&w\\x&y&z\end{bmatrix}\begin{bmatrix}a&0&0\\0&b&0\\0&0&c\end{bmatrix}$

## Hint

A diagonal factor on the left scales rows, and a diagonal factor on the right scales columns.

## Solution

(a) The diagonal matrix on the left multiplies the rows of the second factor by $a$, $b$ and $c$:

$$\begin{bmatrix}a&0&0\\0&b&0\\0&0&c\end{bmatrix}\begin{bmatrix}u&v\\w&x\\y&z\end{bmatrix}=\begin{bmatrix}au&av\\bw&bx\\cy&cz\end{bmatrix}$$

(b) The diagonal matrix on the right multiplies the columns of the first factor by $a$, $b$ and $c$:

$$\begin{bmatrix}r&s&t\\u&v&w\\x&y&z\end{bmatrix}\begin{bmatrix}a&0&0\\0&b&0\\0&0&c\end{bmatrix}=\begin{bmatrix}ar&bs&ct\\au&bv&cw\\ax&by&cz\end{bmatrix}$$
