---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q42.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, verify that the matrices and scalars in Exercise 1 satisfy the stated properties.
$$A=\begin{bmatrix}3&-1\\2&4\end{bmatrix},\quad B=\begin{bmatrix}0&2\\1&-4\end{bmatrix},\quad C=\begin{bmatrix}4&1\\-3&-2\end{bmatrix},\quad a=4$$

3. (a) $(A^T)^T=A$
(b) $(AB)^T=B^TA^T$

## Hint

Transpose by interchanging rows and columns, and remember that a product transposes in reverse order.

## Solution

(a) $A^T=\begin{bmatrix}3&2\\-1&4\end{bmatrix}$, so $(A^T)^T=\begin{bmatrix}3&-1\\2&4\end{bmatrix}=A$.

(b) $AB=\begin{bmatrix}-1&10\\4&-12\end{bmatrix}$, so $(AB)^T=\begin{bmatrix}-1&4\\10&-12\end{bmatrix}$. And $B^TA^T=\begin{bmatrix}0&1\\2&-4\end{bmatrix}\begin{bmatrix}3&2\\-1&4\end{bmatrix}=\begin{bmatrix}-1&4\\10&-12\end{bmatrix}$.
