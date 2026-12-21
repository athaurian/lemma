---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 17
question_label: "4.4 Exercise 20"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q17.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Use the Wronskian to show that the functions $f_1(x) = e^x$, $f_2(x) = xe^x$, and $f_3(x) = x^2e^x$ are linearly independent vectors in $C^\infty(-\infty, \infty)$.

## Hint

Factor $e^x$ out of each row of the Wronskian matrix before evaluating its determinant.

## Solution

Differentiating each function twice and factoring $e^x$ from each row of the Wronskian matrix,
$$W(x) = e^{3x}\det\begin{bmatrix} 1 & x & x^2 \\ 1 & 1 + x & 2x + x^2 \\ 1 & 2 + x & 2 + 4x + x^2 \end{bmatrix}.$$
Subtracting row 1 from rows 2 and 3 and then subtracting the new row 2 from row 3 leaves the upper triangular matrix
$$\begin{bmatrix} 1 & x & x^2 \\ 0 & 1 & 2x \\ 0 & 0 & 2 \end{bmatrix},$$
so $W(x) = 2e^{3x} \neq 0$. The functions are linearly independent.
