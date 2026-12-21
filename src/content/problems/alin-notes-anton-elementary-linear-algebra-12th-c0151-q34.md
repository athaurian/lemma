---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

34. In each part, find the determinant given that $A$ is a $4 \times 4$ matrix for which $\det(A) = -2$.

a. $\det(-A)$ b. $\det(A^{-1})$ c. $\det(2A^{T})$ d. $\det(A^{3})$

## Hint

For a $4 \times 4$ matrix, $\det(kA) = k^4 \det(A)$, and $\det(-A) = (-1)^4 \det(A)$.

## Solution

a. $\det(-A) = (-1)^4 \det(A) = -2$.
b. $\det(A^{-1}) = \frac{1}{-2} = -\frac{1}{2}$.
c. $\det(2A^{T}) = 2^4 \det(A^{T}) = 16(-2) = -32$.
d. $\det(A^{3}) = (\det A)^3 = (-2)^3 = -8$.
