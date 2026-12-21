---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 156
question_label: "5.3 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q156.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Solve the equation $i\mathbf{x} - 3\mathbf{v} = \mathbf{u}$ for $\mathbf{x}$, where $\mathbf{u}$ and $\mathbf{v}$ are the vectors in Exercise 3.

## Hint

Isolate $i\mathbf{x}$ first, then multiply both sides by $1/i = -i$.

## Solution

From Exercise 3, $\mathbf{u} = (3 - 4i,\ 2 + i,\ -6i)$ and $\mathbf{v} = (1 + i,\ 2 - i,\ 4)$. Adding $3\mathbf{v}$ to both sides gives

$$i\mathbf{x} = \mathbf{u} + 3\mathbf{v} = (3 - 4i,\ 2 + i,\ -6i) + (3 + 3i,\ 6 - 3i,\ 12) = (6 - i,\ 8 - 2i,\ 12 - 6i).$$

Since $1/i = -i$, multiply by $-i$:

$$\mathbf{x} = -i(6 - i,\ 8 - 2i,\ 12 - 6i) = (-1 - 6i,\ -2 - 8i,\ -6 - 12i).$$

As a check, $i\mathbf{x} - 3\mathbf{v} = (6 - i,\ 8 - 2i,\ 12 - 6i) - (3 + 3i,\ 6 - 3i,\ 12) = (3 - 4i,\ 2 + i,\ -6i) = \mathbf{u}$.
