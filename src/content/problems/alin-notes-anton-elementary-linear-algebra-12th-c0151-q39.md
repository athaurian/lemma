---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

39. Prove that if $\det(A) = 1$ and all the entries in $A$ are integers, then all the entries in $A^{-1}$ are integers.

## Hint

Use the adjoint formula for the inverse.

## Solution

Since $\det(A) = 1 \neq 0$, $A$ is invertible and

$$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = \operatorname{adj}(A).$$

Each entry of $\operatorname{adj}(A)$ is a cofactor of $A$, that is, up to sign a determinant of an $(n-1) \times (n-1)$ submatrix of $A$. Such a submatrix has integer entries, so its determinant is an integer. Hence every entry of $A^{-1}$ is an integer.
