---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 168
question_label: "5.3 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q168.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the eigenvalues and bases for the eigenspaces of $A$.

17. $$A = \begin{bmatrix} 5 & -2 \\ 1 & 3 \end{bmatrix}$$

## Hint

Solve the characteristic equation $\det(\lambda I - A) = 0$, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

The characteristic polynomial is

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 5 & 2 \\ -1 & \lambda - 3 \end{vmatrix} = (\lambda - 5)(\lambda - 3) + 2 = \lambda^2 - 8\lambda + 17,$$

with roots $\lambda = 4 \pm i$.

For $\lambda = 4 + i$,

$$(4 + i)I - A = \begin{bmatrix} -1 + i & 2 \\ -1 & 1 + i \end{bmatrix}.$$

The second row gives $-x + (1 + i)y = 0$, so $x = (1 + i)y$. Taking $y = 1$ gives $\mathbf{x} = (1 + i,\ 1)$, and the first row is consistent because $(-1 + i)(1 + i) + 2 = -2 + 2 = 0$.

For $\lambda = 4 - i$, conjugating the equations above gives the eigenvector $(1 - i,\ 1)$.

The eigenvalues are $4 + i$ and $4 - i$, with eigenspaces spanned by $(1 + i,\ 1)$ and $(1 - i,\ 1)$ respectively.
