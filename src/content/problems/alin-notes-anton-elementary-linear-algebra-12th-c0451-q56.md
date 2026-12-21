---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 56
question_label: "Supplementary Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q56.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Classify the quadratic form
$$x_1^{2} - 3x_1x_2 + 4x_2^{2}$$
as one of the following:

- positive definite
- negative definite
- indefinite
- positive semidefinite
- negative semidefinite

## Hint

Use Sylvester's criterion on the symmetric matrix of the form.

## Solution

The symmetric matrix is $A = \begin{bmatrix} 1 & -\frac32 \\[2pt] -\frac32 & 4 \end{bmatrix}$. Its leading principal minors are
$$\det(M_1) = 1 > 0, \qquad \det(M_2) = \det(A) = 4 - \frac94 = \frac74 > 0.$$
Both are positive, so $A$ is positive definite.
