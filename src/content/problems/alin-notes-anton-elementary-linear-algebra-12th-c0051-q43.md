---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q43.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, verify that the matrices and scalars in Exercise 1 satisfy the stated properties.
$$A=\begin{bmatrix}3&-1\\2&4\end{bmatrix},\quad B=\begin{bmatrix}0&2\\1&-4\end{bmatrix},\quad C=\begin{bmatrix}4&1\\-3&-2\end{bmatrix},\quad a=4$$

4. (a) $(A+B)^T=A^T+B^T$
(b) $(aC)^T=aC^T$

## Hint

Transpose of a sum is the sum of the transposes, and scalars pull out of a transpose.

## Solution

(a) $A+B=\begin{bmatrix}3&1\\3&0\end{bmatrix}$, so $(A+B)^T=\begin{bmatrix}3&3\\1&0\end{bmatrix}$. Also $A^T+B^T=\begin{bmatrix}3&2\\-1&4\end{bmatrix}+\begin{bmatrix}0&1\\2&-4\end{bmatrix}=\begin{bmatrix}3&3\\1&0\end{bmatrix}$.

(b) $aC=\begin{bmatrix}16&4\\-12&-8\end{bmatrix}$, so $(aC)^T=\begin{bmatrix}16&-12\\4&-8\end{bmatrix}$. And $aC^T=4\begin{bmatrix}4&-3\\1&-2\end{bmatrix}=\begin{bmatrix}16&-12\\4&-8\end{bmatrix}$.
