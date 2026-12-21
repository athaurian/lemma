---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q32.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

32. Let $A\mathbf{x} = \mathbf{b}$ be the system in Exercise 31.

a. Solve by Cramer's rule.
b. Solve by Gauss-Jordan elimination.
c. Which method involves fewer computations?

## Hint

The coefficient matrix and constants are those of the $4 \times 4$ system in Exercise 31, and its determinant is already known to be $-424$.

## Solution

a. Cramer's rule needs five $4 \times 4$ determinants. From Exercise 31, $\det(A) = -424$ and $y = 0$. Replacing the other columns gives $\det(A_1) = -424$, $\det(A_3) = -848$, and $\det(A_4) = 0$, so

$$x = 1, \qquad y = 0, \qquad z = 2, \qquad w = 0.$$

b. Gauss-Jordan elimination on $[A \mid b]$ produces the same reduced row echelon form

$$\begin{bmatrix} 1 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 2 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}.$$

c. Gauss-Jordan elimination involves far fewer arithmetic operations. Cramer's rule requires five $4 \times 4$ determinants (roughly $5 \cdot 4! $ term products), while elimination needs on the order of $n^3 = 64$ row-operation steps. Cramer's rule is mainly a theoretical tool.
