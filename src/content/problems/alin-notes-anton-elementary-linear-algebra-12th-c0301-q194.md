---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 194
question_label: "5.4 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. Show that if $A$ is diagonalizable and
$$y = \begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}$$
is a solution of the system $y' = Ay$, then each $y_i$ is a linear combination of $e^{\lambda_1 x}, e^{\lambda_2 x}, \ldots, e^{\lambda_n x}$, where $\lambda_1, \lambda_2, \ldots, \lambda_n$ are the eigenvalues of $A$.

## Hint

Change variables with the diagonalizing matrix: set $u = P^{-1}y$ and show that $u' = Du$ with $D$ diagonal.

## Solution

Because $A$ is diagonalizable, we can choose an invertible matrix $P = [x_1 \mid x_2 \mid \cdots \mid x_n]$ whose columns are eigenvectors of $A$, so that
$$P^{-1}AP = D = \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & \vdots & & \vdots \\ 0 & 0 & \cdots & \lambda_n \end{bmatrix},$$
where $\lambda_1, \lambda_2, \ldots, \lambda_n$ are the eigenvalues of $A$.

Let $y$ be a solution of $y' = Ay$ and set $u = P^{-1}y$. Then
$$u' = P^{-1}y' = P^{-1}Ay = P^{-1}APu = Du.$$
Componentwise, $u_i' = \lambda_i u_i$, so $u_i = c_i e^{\lambda_i x}$ for constants $c_i$. Hence
$$y = Pu = \sum_{i=1}^{n} u_i x_i = \sum_{i=1}^{n} c_i e^{\lambda_i x} x_i.$$
The $j$-th component
$$y_j = \sum_{i=1}^{n} c_i e^{\lambda_i x} (x_i)_j$$
is a linear combination of $e^{\lambda_1 x}, e^{\lambda_2 x}, \ldots, e^{\lambda_n x}$, as claimed.
