---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 13
question_label: "4.4 Exercise 17"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) The functions
$$f_1(x) = x \qquad \text{and} \qquad f_2(x) = \cos x$$
are linearly independent in $F(-\infty, \infty)$ because neither function is a scalar multiple of the other. Confirm the linear independence using the Wronskian.

## Hint

The Wronskian of two functions is $W(x) = \det\begin{bmatrix} f_1 & f_2 \\ f_1' & f_2' \end{bmatrix}$. One point where $W \neq 0$ proves independence.

## Solution

$$W(x) = \det\begin{bmatrix} x & \cos x \\ 1 & -\sin x \end{bmatrix} = -x\sin x - \cos x.$$
At $x = 0$ this equals $-1 \neq 0$. Since the Wronskian is not identically zero, $f_1$ and $f_2$ are linearly independent.
