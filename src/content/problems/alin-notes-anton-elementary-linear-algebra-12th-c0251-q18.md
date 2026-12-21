---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 18
question_label: "4.4 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q18.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Use the Wronskian to show that the functions $f_1(x) = \sin x$, $f_2(x) = \cos x$, and $f_3(x) = x\cos x$ are linearly independent vectors in $C^\infty(-\infty, \infty)$.

## Hint

Build the $3 \times 3$ Wronskian matrix from the functions and their first two derivatives, then evaluate the determinant.

## Solution

Differentiating each function twice gives
$$W(x) = \det\begin{bmatrix} \sin x & \cos x & x\cos x \\ \cos x & -\sin x & \cos x - x\sin x \\ -\sin x & -\cos x & -2\sin x - x\cos x \end{bmatrix} = 2\sin x.$$
For example at $x = \pi/2$ the value is $W = 2 \neq 0$, so the Wronskian is not identically zero and the functions are linearly independent.
