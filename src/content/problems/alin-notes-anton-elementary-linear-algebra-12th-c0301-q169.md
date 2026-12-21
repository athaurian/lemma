---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 169
question_label: "5.3 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q169.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the eigenvalues and bases for the eigenspaces of $A$.

18. $$A = \begin{bmatrix} 8 & 6 \\ -3 & 2 \end{bmatrix}$$

## Hint

Solve the characteristic equation $\det(\lambda I - A) = 0$, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

The characteristic polynomial is

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 8 & -6 \\ 3 & \lambda - 2 \end{vmatrix} = (\lambda - 8)(\lambda - 2) + 18 = \lambda^2 - 10\lambda + 34,$$

with roots $\lambda = 5 \pm 3i$.

For $\lambda = 5 + 3i$,

$$(5 + 3i)I - A = \begin{bmatrix} -3 + 3i & -6 \\ 3 & 3 + 3i \end{bmatrix}.$$

The second row gives $3x + (3 + 3i)y = 0$, so $x = -(1 + i)y$. Taking $y = 1$ gives $\mathbf{x} = (-1 - i,\ 1)$, and the first row is consistent because $(-3 + 3i)(-1 - i) - 6 = 6 - 6 = 0$.

For $\lambda = 5 - 3i$, conjugating the equations above gives the eigenvector $(-1 + i,\ 1)$.

The eigenvalues are $5 + 3i$ and $5 - 3i$, with eigenspaces spanned by $(-1 - i,\ 1)$ and $(-1 + i,\ 1)$ respectively.
