---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

32. Prove: If $A$ is an $n \times n$ matrix, then

$$\det[\operatorname{adj}(A)] = [\det(A)]^{n-1}.$$

## Hint

Use $\operatorname{adj}(A) = \det(A)A^{-1}$ when $A$ is invertible, and the rank of the adjoint when $A$ is singular.

## Solution

Case 1, $A$ invertible. Then $\operatorname{adj}(A) = \det(A)A^{-1}$ and

$$\det[\operatorname{adj}(A)] = \det(\det(A)A^{-1}) = [\det(A)]^{n}\det(A^{-1}) = \frac{[\det(A)]^{n}}{\det(A)} = [\det(A)]^{n-1}.$$

Case 2, $A$ singular with $\operatorname{rank}(A) = n - 1$. Then $\operatorname{adj}(A) \neq 0$ but has rank $1$, so $\det[\operatorname{adj}(A)] = 0 = 0^{n-1} = [\det(A)]^{n-1}$.

Case 3, $A$ singular with $\operatorname{rank}(A) \leq n - 2$. Then every cofactor of $A$ is zero, so $\operatorname{adj}(A) = 0$ and again both sides are zero.

For $n = 1$, $\operatorname{adj}([a]) = [1]$ and $1 = a^0$, so the formula also holds.
