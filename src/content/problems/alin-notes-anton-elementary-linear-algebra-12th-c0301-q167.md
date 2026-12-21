---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 167
question_label: "5.3 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q167.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the eigenvalues and bases for the eigenspaces of $A$.

16. $$A = \begin{bmatrix} -1 & -5 \\ 4 & 7 \end{bmatrix}$$

## Hint

Solve the characteristic equation $\det(\lambda I - A) = 0$, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

The characteristic polynomial is

$$\det(\lambda I - A) = \begin{vmatrix} \lambda + 1 & 5 \\ -4 & \lambda - 7 \end{vmatrix} = (\lambda + 1)(\lambda - 7) + 20 = \lambda^2 - 6\lambda + 13,$$

with roots $\lambda = 3 \pm 2i$.

For $\lambda = 3 + 2i$,

$$(3 + 2i)I - A = \begin{bmatrix} 4 + 2i & 5 \\ -4 & -4 + 2i \end{bmatrix}.$$

The second row gives $-4x + (-4 + 2i)y = 0$, so $x = \left(-1 + \tfrac{i}{2}\right)y$. Taking $y = 2$ gives $\mathbf{x} = (-2 + i,\ 2)$, and the first row is consistent because $(4 + 2i)(-2 + i) + 10 = -10 + 10 = 0$.

For $\lambda = 3 - 2i$, conjugating the equations above gives the eigenvector $(-2 - i,\ 2)$.

The eigenvalues are $3 + 2i$ and $3 - 2i$, with eigenspaces spanned by $(-2 + i,\ 2)$ and $(-2 - i,\ 2)$ respectively.
