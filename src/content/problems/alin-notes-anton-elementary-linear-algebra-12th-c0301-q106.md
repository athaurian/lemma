---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 106
question_label: "5.1 Exercise T1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q106.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Technology.

For the given matrix $A$, find the characteristic polynomial and the eigenvalues, and then use the method of Example 7 to find bases for the eigenspaces.

$$A = \begin{bmatrix} -8 & 33 & 38 & 173 & -30 \\ 0 & 0 & -1 & -4 & 0 \\ 0 & 0 & -5 & -25 & 1 \\ 0 & 0 & 1 & 5 & 0 \\ 4 & -16 & -19 & -86 & 15 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$ and factor it by testing integer roots. Then row reduce $\lambda I - A$ for each eigenvalue and read off the null space.

## Solution

Expanding $\det(\lambda I - A)$ gives

$$p(\lambda) = \lambda^{5} - 7\lambda^{4} + 19\lambda^{3} - 25\lambda^{2} + 16\lambda - 4.$$

Testing the integer candidates $\lambda = 1$ and $\lambda = 2$ ($p(1) = 0$ and $p(2) = 0$) and factoring,

$$p(\lambda) = (\lambda - 1)^{3}(\lambda - 2)^{2}.$$

So the eigenvalues are $\lambda = 1$ (algebraic multiplicity $3$) and $\lambda = 2$ (algebraic multiplicity $2$).

For $\lambda = 1$: row reducing $I - A$ gives

$$\begin{bmatrix} 1 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 4 \\ 0 & 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$

so $x_{2} = 0$, $x_{1} = -x_{5}$, $x_{3} = -4x_{5}$, $x_{4} = x_{5}$. A basis is $\{(1, 0, 4, -1, -1)\}$.

For $\lambda = 2$: row reducing $2I - A$ gives

$$\begin{bmatrix} 1 & 0 & 0 & 0 & 31/16 \\ 0 & 1 & 0 & 0 & 1/8 \\ 0 & 0 & 1 & 0 & 3/4 \\ 0 & 0 & 0 & 1 & -1/4 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$

so $x_{1} = -\frac{31}{16}x_{5}$, $x_{2} = -\frac{1}{8}x_{5}$, $x_{3} = -\frac{3}{4}x_{5}$, $x_{4} = \frac{1}{4}x_{5}$. A basis is $\{(-31, -2, -12, 4, 16)\}$.

The repeated eigenvalues have one-dimensional eigenspaces, so each basis contains a single vector.
