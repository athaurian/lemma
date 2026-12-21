---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 60
question_label: "Supplementary Exercise 11"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $U$ is an $n \times n$ unitary matrix and
$$|z_1| = |z_2| = \cdots = |z_n| = 1$$
then the product
$$U\begin{bmatrix} z_1 & 0 & 0 & \cdots & 0 \\ 0 & z_2 & 0 & \cdots & 0 \\ \vdots & \vdots & \vdots & & \vdots \\ 0 & 0 & 0 & \cdots & z_n \end{bmatrix}$$
is also unitary.

## Hint

Write the diagonal factor as $Z$ and compute $(UZ)^{*}(UZ)$.

## Solution

Let $Z = \operatorname{diag}(z_1, \ldots, z_n)$. Since $|z_j| = 1$, we have $Z^{*}Z = \operatorname{diag}(|z_1|^{2}, \ldots, |z_n|^{2}) = I$. Then, using $U^{*}U = I$,
$$(UZ)^{*}(UZ) = Z^{*}U^{*}UZ = Z^{*}Z = I,$$
so $UZ$ is unitary.
