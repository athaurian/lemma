---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 157
question_label: "19"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Determine whether the solution space of the system $A\mathbf{x} = \mathbf{0}$ is a line through the origin, a plane through the origin, or the origin only. If it is a plane, find an equation for it. If it is a line, find parametric equations for it.

(a) $A = \begin{bmatrix} -1 & 1 & 1 \\ 3 & -1 & 0 \\ 2 & -4 & -5 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{bmatrix}$

(c) $A = \begin{bmatrix} 1 & -3 & 1 \\ 2 & -6 & 2 \\ 3 & -9 & 3 \end{bmatrix}$

(d) $A = \begin{bmatrix} 1 & -1 & 1 \\ 2 & -1 & 4 \\ 3 & 1 & 11 \end{bmatrix}$

## Hint

Compute the rank of each $3 \times 3$ matrix. Rank $3$ gives the origin, rank $2$ gives a line, rank $1$ gives a plane.

## Solution

(a) The rank is $2$, so the solution space is a line. Solving gives $x = -\tfrac{1}{2}t$, $y = -\tfrac{3}{2}t$, $z = t$.

(b) The rank is $3$, so the solution space is the origin only.

(c) All three rows are multiples of $(1, -3, 1)$, so the rank is $1$ and the solution space is the plane $x - 3y + z = 0$.

(d) The rank is $2$, so the solution space is a line. Solving gives $x = -3t$, $y = -2t$, $z = t$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24):

19. a. Line; $x = -\tfrac{1}{2}t$, $y = -\tfrac{3}{2}t$, $z = t$ b. Origin c. Plane; $x - 3y + z = 0$ d. Line; $x = -3t$, $y = -2t$, $z = t$
