---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 166
question_label: "5.3 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q166.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the eigenvalues and bases for the eigenspaces of $A$.

15. $$A = \begin{bmatrix} 4 & -5 \\ 1 & 0 \end{bmatrix}$$

## Hint

Solve the characteristic equation $\det(\lambda I - A) = 0$, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

The characteristic polynomial is

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & 5 \\ -1 & \lambda \end{vmatrix} = \lambda(\lambda - 4) + 5 = \lambda^2 - 4\lambda + 5,$$

with roots $\lambda = 2 \pm i$.

For $\lambda = 2 + i$,

$$(2 + i)I - A = \begin{bmatrix} -2 + i & 5 \\ -1 & 2 + i \end{bmatrix}.$$

The second row gives $-x + (2 + i)y = 0$, so $x = (2 + i)y$. Taking $y = 1$ gives $\mathbf{x} = (2 + i,\ 1)$, and the first row is consistent because $(-2 + i)(2 + i) + 5 = -5 + 5 = 0$.

For $\lambda = 2 - i$, conjugating the equations above gives the eigenvector $(2 - i,\ 1)$.

The eigenvalues are $2 + i$ and $2 - i$, with eigenspaces spanned by $(2 + i,\ 1)$ and $(2 - i,\ 1)$ respectively.
