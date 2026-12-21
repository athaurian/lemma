---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 185
question_label: "9"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 240)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Determine whether the following polynomials span $P_2$.
$$p_1 = 1 - x + 2x^2, \quad p_2 = 3 + x, \quad p_3 = 5 - x + 4x^2, \quad p_4 = -2 - 2x + 2x^2$$

## Hint

$P_2$ has dimension $3$. Test whether the coefficient vectors span $\mathbb{R}^3$, for example by reducing the matrix of coefficients.

## Solution

The coefficient vectors (constant, $x$, $x^2$) are
$$(1, -1, 2), \quad (3, 1, 0), \quad (5, -1, 4), \quad (-2, -2, 2).$$
Reducing the matrix with these as columns gives rank $2$ (for example $p_3 = 2p_1 + p_2$ and $p_4 = p_1 - p_2$), so they span only a plane in $P_2$ and not all of $P_2$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): The polynomials do not span $P_2$.
