---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 186
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q186.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 240)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the following polynomials span $P_2$.
$$p_1 = 1 + x, \quad p_2 = 1 - x, \quad p_3 = 1 + x + x^2, \quad p_4 = 2 - x^2$$

## Hint

$P_2$ has dimension $3$. Show that $1$, $x$, and $x^2$ can each be built from $p_1$, $p_2$, $p_3$, $p_4$.

## Solution

The coefficient vectors are $(1, 1, 0)$, $(1, -1, 0)$, $(1, 1, 1)$, $(2, 0, -1)$. Then
$$p_1 + p_2 = (2, 0, 0) = 2, \qquad p_1 - p_2 = (0, 2, 0) = 2x,$$
so the constants $1$ and $x$ are in the span, and
$$p_3 - p_1 = (0, 0, 1) = x^2$$
is too. Since $1$, $x$, and $x^2$ span $P_2$, the polynomials $p_1, p_2, p_3, p_4$ span $P_2$.
