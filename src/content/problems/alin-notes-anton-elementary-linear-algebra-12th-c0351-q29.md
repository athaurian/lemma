---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 29
question_label: "Chapter 5 Supplementary Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $b \neq 0$, then

$$A = \begin{bmatrix} a & b \\ 0 & a \end{bmatrix}$$

is not diagonalizable.

## Hint

The only eigenvalue is $a$, so compare $A$ with the diagonal matrix $aI$.

## Solution

The characteristic polynomial is $(\lambda - a)^2$, so $a$ is the only eigenvalue, with algebraic multiplicity 2. If $A$ were diagonalizable, it would be similar to the diagonal matrix of its eigenvalues, namely $aI$. But then

$$A = P^{-1}(aI)P = aI = \begin{bmatrix} a & 0 \\ 0 & a \end{bmatrix},$$

which contradicts $b \neq 0$. Hence $A$ is not diagonalizable.

