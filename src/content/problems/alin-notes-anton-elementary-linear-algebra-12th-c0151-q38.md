---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 38
question_label: "38"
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

38. Let $A\mathbf{x} = \mathbf{b}$ be a system of $n$ linear equations in $n$ unknowns with integer coefficients and integer constants. Prove that if $\det(A) = 1$, the solution $\mathbf{x}$ has integer entries.

## Hint

Apply Cramer's rule and recall that a determinant is a sum of products of entries.

## Solution

Since $\det(A) = 1 \neq 0$, Cramer's rule gives

$$x_j = \frac{\det(A_j)}{\det(A)} = \det(A_j)$$

for each $j$, where $A_j$ is $A$ with its $j$th column replaced by $\mathbf{b}$. The matrix $A_j$ has integer entries, since $A$ and $\mathbf{b}$ do. A determinant is a signed sum of products of entries, hence an integer when the entries are integers. Therefore each $x_j = \det(A_j)$ is an integer.
