---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 159
question_label: "5.3 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q159.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, find $\overline{A}$, $\operatorname{Re}(A)$, $\operatorname{Im}(A)$, $\det(A)$, and $\operatorname{tr}(A)$.

8. $$A = \begin{bmatrix} 4i & 2 - 3i \\ 2 + 3i & 1 \end{bmatrix}$$

## Hint

Form $\overline{A}$, $\operatorname{Re}(A)$, and $\operatorname{Im}(A)$ entry by entry, then use $\det(A) = a_{11}a_{22} - a_{12}a_{21}$ and $\operatorname{tr}(A) = a_{11} + a_{22}$.

## Solution

Conjugating each entry gives

$$\overline{A} = \begin{bmatrix} -4i & 2 + 3i \\ 2 - 3i & 1 \end{bmatrix}.$$

Reading off real and imaginary parts of each entry,

$$\operatorname{Re}(A) = \begin{bmatrix} 0 & 2 \\ 2 & 1 \end{bmatrix}, \qquad \operatorname{Im}(A) = \begin{bmatrix} 4 & -3 \\ 3 & 0 \end{bmatrix}.$$

The determinant is

$$\det(A) = (4i)(1) - (2 - 3i)(2 + 3i) = 4i - (4 + 9) = -13 + 4i,$$

and the trace is

$$\operatorname{tr}(A) = 4i + 1 = 1 + 4i.$$
