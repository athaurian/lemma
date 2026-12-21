---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q70.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

31. (a) Give an example of two $2\times2$ matrices such that
$$(A+B)(A-B)\neq A^2-B^2$$
(b) State a valid formula for multiplying out $(A+B)(A-B)$.
(c) What condition can you impose on $A$ and $B$ that will allow you to write $(A+B)(A-B)=A^2-B^2$?

## Hint

Multiply out without assuming that $AB=BA$.

## Solution

(a) Take $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $B=\begin{bmatrix}0&1\\0&0\end{bmatrix}$. Then $(A+B)(A-B)=\begin{bmatrix}1&1\\0&0\end{bmatrix}\begin{bmatrix}1&-1\\0&0\end{bmatrix}=\begin{bmatrix}1&-1\\0&0\end{bmatrix}$, while $A^2-B^2=\begin{bmatrix}1&0\\0&0\end{bmatrix}-\begin{bmatrix}0&0\\0&0\end{bmatrix}=\begin{bmatrix}1&0\\0&0\end{bmatrix}$.

(b) $(A+B)(A-B)=A^2-AB+BA-B^2$.

(c) If $A$ and $B$ commute, $AB=BA$, so the middle terms cancel and $(A+B)(A-B)=A^2-B^2$.
