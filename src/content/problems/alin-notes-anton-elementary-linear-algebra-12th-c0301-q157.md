---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 157
question_label: "5.3 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q157.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Solve the equation $(1 + i)\mathbf{x} + 2\mathbf{u} = \mathbf{v}$ for $\mathbf{x}$, where $\mathbf{u}$ and $\mathbf{v}$ are the vectors in Exercise 4.

## Hint

Isolate $\mathbf{x}$ and divide by $1 + i$, using $1/(1 + i) = (1 - i)/2$.

## Solution

From Exercise 4, $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$ and $\mathbf{v} = (4,\ 3 + 2i,\ i - 3)$. Subtracting $2\mathbf{u}$ from both sides gives

$$(1 + i)\mathbf{x} = \mathbf{v} - 2\mathbf{u} = (4,\ 3 + 2i,\ i - 3) - (12,\ 2 + 8i,\ 12 - 4i) = (-8,\ 1 - 6i,\ -15 + 5i).$$

Since $1/(1 + i) = (1 - i)/2$, multiply by $(1 - i)/2$:

$$\mathbf{x} = \tfrac{1}{2}(1 - i)(-8,\ 1 - 6i,\ -15 + 5i) = (-4 + 4i,\ -\tfrac{5}{2} - \tfrac{7}{2}i,\ -5 + 10i).$$

As a check, $(1 + i)\mathbf{x} = (-8,\ 1 - 6i,\ -15 + 5i)$, so adding $2\mathbf{u} = (12,\ 2 + 8i,\ 12 - 4i)$ recovers $\mathbf{v} = (4,\ 3 + 2i,\ i - 3)$.
