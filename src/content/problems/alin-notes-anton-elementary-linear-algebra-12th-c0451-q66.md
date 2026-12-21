---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 66
question_label: "8.1 Exercise 2"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, suppose that $T$ is a mapping whose domain is the vector space $M_{22}$. In each part, determine whether $T$ is a linear transformation, and if so, find its kernel.

a. $T(A) = (A)_{11}$

b. $T(A) = 0_{2 \times 2}$

c. $T(A) = cA$

## Hint

Each map is a linear operation on $A$ (an entry projection, the zero map, and scalar multiplication), and the kernel is the set mapped to the zero matrix.

## Solution

**a. Linear.** The map $A \mapsto a_{11}$ is the composition of matrix addition with a coordinate projection, so it is linear. Its kernel is $\{A : a_{11} = 0\} = \left\{\begin{bmatrix} 0 & b \\ c & d \end{bmatrix}\right\} = \operatorname{span}\{E_{12}, E_{21}, E_{22}\}$, of dimension $3$.

**b. Linear.** The zero map is linear. Its kernel is all of $M_{22}$.

**c. Linear.** $T(A+B) = c(A+B) = cA+cB = T(A)+T(B)$ and $T(kA) = c(kA) = k(cA) = kT(A)$. If $c \neq 0$ the kernel is $\{0\}$, and if $c = 0$ the kernel is $M_{22}$.
