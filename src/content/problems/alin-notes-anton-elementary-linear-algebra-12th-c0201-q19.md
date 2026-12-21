---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Find the general solution to the linear system and confirm that the row vectors of the coefficient matrix are orthogonal to the solution vectors.

$$x_1 + 5x_2 + x_3 + 2x_4 - x_5 = 0, \qquad x_1 - 2x_2 - x_3 + 3x_4 + 2x_5 = 0$$

## Hint

Substitute $x_3 = r$, $x_4 = s$, $x_5 = t$ into the system and solve the resulting two equations for $x_1$ and $x_2$.

## Solution

Set $x_3 = r$, $x_4 = s$, $x_5 = t$. The two equations become
$$x_1 + 5x_2 = -r - 2s + t, \qquad x_1 - 2x_2 = r - 3s - 2t.$$
Subtracting gives $7x_2 = -2r + s + 3t$, so $x_2 = -\tfrac{2}{7}r + \tfrac{1}{7}s + \tfrac{3}{7}t$, and then
$$x_1 = -5x_2 - r - 2s + t = \tfrac{3}{7}r - \tfrac{19}{7}s - \tfrac{8}{7}t.$$
Hence
$$\mathbf{x} = \left(\tfrac{3}{7}r - \tfrac{19}{7}s - \tfrac{8}{7}t,\; -\tfrac{2}{7}r + \tfrac{1}{7}s + \tfrac{3}{7}t,\; r,\; s,\; t\right).$$
Dotting each row, $(1, 5, 1, 2, -1)$ and $(1, -2, -1, 3, 2)$, with $\mathbf{x}$ and collecting coefficients of $r, s, t$ gives $0$ in every case.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $x_1 = \tfrac{3}{7}r - \tfrac{19}{7}s - \tfrac{8}{7}t$, $x_2 = -\tfrac{2}{7}r + \tfrac{1}{7}s + \tfrac{3}{7}t$, $x_3 = r$, $x_4 = s$, $x_5 = t$
