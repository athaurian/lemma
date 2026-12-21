---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 108
question_label: "7.2 Exercise 27"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the result in Exercise 29 of Section 5.1 to prove Theorem 7.2.2 (a) for $2 \times 2$ symmetric matrices.

## Hint

Exercise 29 of Section 5.1 gives the eigenvalues of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ as $\frac{1}{2}\left[(a+d) \pm \sqrt{(a-d)^2 + 4bc}\right]$. For a symmetric matrix $c = b$.

## Solution

Let $A = \begin{bmatrix} a & b \\ b & d \end{bmatrix}$ be a $2 \times 2$ symmetric matrix with real entries. Its characteristic equation is
$$\lambda^2 - (a+d)\lambda + (ad - b^2) = 0.$$
By Exercise 29 of Section 5.1, the solutions are
$$\lambda = \frac{1}{2}\left[(a+d) \pm \sqrt{(a-d)^2 + 4b^2}\right].$$
The discriminant satisfies
$$(a-d)^2 + 4b^2 \ge 0$$
because both terms are squares of real numbers and hence nonnegative. Therefore the square root is a real number and both eigenvalues are real. This proves Theorem 7.2.2(a) for $2 \times 2$ symmetric matrices.
