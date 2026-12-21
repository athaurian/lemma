---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 16
question_label: "4.4 Exercise 19"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Use the Wronskian to show that the following sets of vectors are linearly independent.

a. $1, x, e^x$

b. $1, x, x^2$

## Hint

Form the determinant of the matrix whose rows are the functions and their successive derivatives. A nonzero value anywhere proves independence.

## Solution

**a.** The Wronskian matrix is
$$W(x) = \det\begin{bmatrix} 1 & x & e^x \\ 0 & 1 & e^x \\ 0 & 0 & e^x \end{bmatrix} = e^x \neq 0.$$
Since $W(x) \neq 0$ for every $x$, the functions are linearly independent.

**b.** The Wronskian matrix is upper triangular,
$$W(x) = \det\begin{bmatrix} 1 & x & x^2 \\ 0 & 1 & 2x \\ 0 & 0 & 2 \end{bmatrix} = 2 \neq 0,$$
so the functions are linearly independent.
