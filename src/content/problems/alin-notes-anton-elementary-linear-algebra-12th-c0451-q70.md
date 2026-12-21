---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 70
question_label: "8.1 Exercise 6"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q70.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

$T : M_{22} \to \mathbb{R}$, where

a. $T\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = 3a - 4b + c - d$

b. $T\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = a^{2} + b^{2}$

## Hint

For (a) recognize a linear functional in the four entries. For (b) test $T(2A) = 4T(A)$.

## Solution

**a. Linear.** $T$ is a linear combination of the entries. Its kernel is $\{3a-4b+c-d = 0\}$, a hyperplane of dimension $3$ in $M_{22} \cong \mathbb{R}^{4}$, with basis for example
$$\left\{\begin{bmatrix} 4 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} -1 & 0 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\right\}.$$

**b. Not linear.** For $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ we have $T(2A) = 4$ while $2T(A) = 2$.
