---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 101
question_label: "5.1 Exercise 36"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q101.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the eigenvalues and bases for the eigenspaces of

$$A = \begin{bmatrix} -2 & 2 & 3 \\ -2 & 3 & 2 \\ -4 & 2 & 5 \end{bmatrix}$$

and then use Exercises 33 and 34 to find the eigenvalues and bases for the eigenspaces of

a. $A^{-1}$

b. $A - 3I$

c. $A + 2I$

## Hint

First diagonalize the $3 \times 3$ problem directly. Then Exercise 33 replaces each eigenvalue $\lambda$ by $1/\lambda$ for $A^{-1}$, and Exercise 34 replaces it by $\lambda - s$ for $A - sI$, keeping the same eigenvectors.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda + 2 & -2 & -3 \\ 2 & \lambda - 3 & -2 \\ 4 & -2 & \lambda - 5 \end{vmatrix} = (\lambda - 1)(\lambda - 2)(\lambda - 3).$$

So the eigenvalues are $\lambda = 1$, $2$, $3$.

For $\lambda = 1$: $I - A = \begin{bmatrix} 3 & -2 & -3 \\ 2 & -2 & -2 \\ 4 & -2 & -4 \end{bmatrix}$ gives $x_{2} = 0$ and $x_{1} = x_{3}$, so a basis is $\{(1, 0, 1)\}$.

For $\lambda = 2$: $2I - A = \begin{bmatrix} 4 & -2 & -3 \\ 2 & -1 & -2 \\ 4 & -2 & -3 \end{bmatrix}$ gives $x_{3} = 0$ and $x_{2} = 2x_{1}$, so a basis is $\{(1, 2, 0)\}$.

For $\lambda = 3$: $3I - A = \begin{bmatrix} 5 & -2 & -3 \\ 2 & 0 & -2 \\ 4 & -2 & -2 \end{bmatrix}$ gives $x_{1} = x_{2} = x_{3}$, so a basis is $\{(1, 1, 1)\}$.

**a.** By Exercise 33, $A^{-1}$ has eigenvalues $1/1 = 1$, $1/2$, $1/3$, with the same corresponding eigenspace bases $\{(1, 0, 1)\}$, $\{(1, 2, 0)\}$, $\{(1, 1, 1)\}$.

**b.** By Exercise 34 with $s = 3$, $A - 3I$ has eigenvalues $1 - 3 = -2$, $2 - 3 = -1$, $3 - 3 = 0$, with the same eigenspace bases.

**c.** By Exercise 34 with $s = -2$, $A + 2I$ has eigenvalues $1 + 2 = 3$, $2 + 2 = 4$, $3 + 2 = 5$, with the same eigenspace bases.
