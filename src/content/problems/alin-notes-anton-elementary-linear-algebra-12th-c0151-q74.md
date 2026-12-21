---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 31
question_label: "31"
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

31. Prove: If $A$ is invertible, then $\operatorname{adj}(A)$ is invertible and

$$[\operatorname{adj}(A)]^{-1} = \frac{1}{\det(A)}A = \operatorname{adj}(A^{-1}).$$

## Hint

Start from $A\operatorname{adj}(A) = \det(A)I$ and remember that $\det(A) \neq 0$.

## Solution

Since $A$ is invertible, $\det(A) \neq 0$. From $A\operatorname{adj}(A) = \det(A)I$ we get

$$\operatorname{adj}(A) \cdot \frac{1}{\det(A)}A = I \quad \text{and} \quad \frac{1}{\det(A)}A \cdot \operatorname{adj}(A) = I,$$

so $\operatorname{adj}(A)$ is invertible with inverse $[\operatorname{adj}(A)]^{-1} = \frac{1}{\det(A)}A$.

For the second equality, apply the adjoint formula to $A^{-1}$:

$$\operatorname{adj}(A^{-1}) = \det(A^{-1})(A^{-1})^{-1} = \frac{1}{\det(A)}A.$$

Hence $[\operatorname{adj}(A)]^{-1} = \operatorname{adj}(A^{-1})$.
