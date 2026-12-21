---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 203)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

$$x_1 + x_2 + x_3 = 0, \qquad 2x_1 + 2x_2 + 2x_3 = 0$$

## Hint

The two equations are multiples of one another, so the solution is a plane. The dot product of each row with a solution vector should vanish.

## Solution

The second equation is twice the first, so the system reduces to $x_1 + x_2 + x_3 = 0$. Setting $x_2 = s$ and $x_3 = t$ gives $x_1 = -s - t$, hence
$$\mathbf{x} = (-s - t, s, t).$$
Both row vectors are multiples of $(1, 1, 1)$, and $(1, 1, 1) \cdot (-s - t, s, t) = -s - t + s + t = 0$, so each row is orthogonal to every solution vector.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $x_1 = -s - t$, $x_2 = s$, $x_3 = t$
