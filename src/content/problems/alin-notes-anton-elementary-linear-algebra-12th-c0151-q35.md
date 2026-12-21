---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

35. In each part, find the determinant given that $A$ is a $3 \times 3$ matrix for which $\det(A) = 7$.

a. $\det(3A)$ b. $\det(A^{-1})$ c. $\det(2A^{-1})$ d. $\det((2A)^{-1})$

## Hint

For a $3 \times 3$ matrix, $\det(kA) = k^3 \det(A)$ and $\det(A^{-1}) = 1/\det(A)$.

## Solution

a. $\det(3A) = 3^3(7) = 189$.
b. $\det(A^{-1}) = \frac{1}{7}$.
c. $\det(2A^{-1}) = 2^3 \cdot \frac{1}{7} = \frac{8}{7}$.
d. $\det((2A)^{-1}) = \frac{1}{\det(2A)} = \frac{1}{8 \cdot 7} = \frac{1}{56}$.
