---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 175
question_label: "5.3 Exercise 24"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q175.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–26, find an invertible matrix $P$ and a matrix $C$ of form (15) such that $A = PCP^{-1}$.

24. $$A = \begin{bmatrix} 4 & -5 \\ 1 & 0 \end{bmatrix}$$

## Hint

By Theorem 5.3.8, use an eigenvector $\mathbf{x}$ of $\lambda = a - bi$ and set $P = [\operatorname{Re}(\mathbf{x})\ \operatorname{Im}(\mathbf{x})]$ and $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$.

## Solution

From Exercise 15, $A$ has eigenvalues $\lambda = 2 \pm i$, and an eigenvector for $\lambda = 2 - i$ is

$$\mathbf{x} = (2 - i,\ 1).$$

Write $\mathbf{x} = \mathbf{u} + i\mathbf{v}$ with $\mathbf{u} = \operatorname{Re}(\mathbf{x}) = (2, 1)$ and $\mathbf{v} = \operatorname{Im}(\mathbf{x}) = (-1, 0)$, and set

$$P = \begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix}.$$

Then $\det(P) = 1$, so $P$ is invertible. Check $AP = PC$ column by column. Since $A\mathbf{u} = 2\mathbf{u} + 1\mathbf{v}$ and $A\mathbf{v} = -1\mathbf{u} + 2\mathbf{v}$,

$$AP = \begin{bmatrix} 3 & -4 \\ 2 & -1 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix} = PC.$$

Multiplying on the right by $P^{-1}$ gives $A = PCP^{-1}$.
