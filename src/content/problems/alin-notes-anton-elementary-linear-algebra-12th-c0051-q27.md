---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q27.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, how many $3\times3$ matrices $A$ can you find for which the equation is satisfied for all choices of $x$, $y$, and $z$?

27. $A\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}x+y\\x-y\\0\end{bmatrix}$

## Hint

Test with the standard basis vectors to read off the columns of $A$.

## Solution

Taking $(x,y,z)=(1,0,0)$, $(0,1,0)$, $(0,0,1)$ gives the columns of $A$:
$$A\begin{bmatrix}1\\0\\0\end{bmatrix}=\begin{bmatrix}1\\1\\0\end{bmatrix},\quad A\begin{bmatrix}0\\1\\0\end{bmatrix}=\begin{bmatrix}1\\-1\\0\end{bmatrix},\quad A\begin{bmatrix}0\\0\\1\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}.$$
So $A=\begin{bmatrix}1&1&0\\1&-1&0\\0&0&0\end{bmatrix}$ is the only solution: exactly one matrix.
