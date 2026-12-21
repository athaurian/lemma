---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 174
question_label: "5.3 Exercise 23"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q174.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–26, find an invertible matrix $P$ and a matrix $C$ of form (15) such that $A = PCP^{-1}$.

23. $$A = \begin{bmatrix} -1 & -5 \\ 4 & 7 \end{bmatrix}$$

## Hint

By Theorem 5.3.8, use an eigenvector $\mathbf{x}$ of $\lambda = a - bi$ and set $P = [\operatorname{Re}(\mathbf{x})\ \operatorname{Im}(\mathbf{x})]$ and $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$.

## Solution

From Exercise 16, $A$ has eigenvalues $\lambda = 3 \pm 2i$, and an eigenvector for $\lambda = 3 - 2i$ is

$$\mathbf{x} = (-2 - i,\ 2).$$

Write $\mathbf{x} = \mathbf{u} + i\mathbf{v}$ with $\mathbf{u} = \operatorname{Re}(\mathbf{x}) = (-2, 2)$ and $\mathbf{v} = \operatorname{Im}(\mathbf{x}) = (-1, 0)$, and set

$$P = \begin{bmatrix} -2 & -1 \\ 2 & 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 3 & -2 \\ 2 & 3 \end{bmatrix}.$$

Then $\det(P) = 2$, so $P$ is invertible. Check $AP = PC$ column by column. Since $A\mathbf{u} = 3\mathbf{u} + 2\mathbf{v}$ and $A\mathbf{v} = -2\mathbf{u} + 3\mathbf{v}$,

$$AP = \begin{bmatrix} -8 & 1 \\ 6 & -4 \end{bmatrix} = \begin{bmatrix} -2 & -1 \\ 2 & 0 \end{bmatrix}\begin{bmatrix} 3 & -2 \\ 2 & 3 \end{bmatrix} = PC.$$

Multiplying on the right by $P^{-1}$ gives $A = PCP^{-1}$.
