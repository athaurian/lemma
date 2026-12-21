---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 23
question_label: "7.5 Exercise 23"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q23.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, verify that the eigenvalues of the skew-Hermitian matrix $A$ are pure imaginary numbers.
$$A = \begin{bmatrix} 0 & -1+i \\ 1+i & i \end{bmatrix}$$

## Hint

First confirm $A^{*} = -A$, then solve the characteristic equation.

## Solution

Since $\overline{a_{12}} = \overline{-1+i} = -1-i = -a_{21}$ and the diagonal entries $0$ and $i$ are pure imaginary, $A^{*} = -A$.

The characteristic polynomial is
$$\det(\lambda I - A) = \lambda(\lambda - i) - (-1+i)(1+i) = \lambda^{2} - i\lambda + 2,$$
with roots
$$\lambda = \frac{i \pm \sqrt{-1-8}}{2} = \frac{i \pm 3i}{2} = 2i \text{ or } -i.$$
Both eigenvalues, $2i$ and $-i$, are pure imaginary numbers.
