---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 129
question_label: "8.2 Exercise 25"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q129.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the linear transformations $T_1 : P_2 \to P_2$ and $T_2 : P_2 \to P_3$ are given by the formulas $T_1(p(x)) = p(x+1)$ and $T_2(p(x)) = xp(x)$. Find $(T_2 \circ T_1)(a_0+a_1x+a_2x^{2})$.

## Hint

Apply $T_1$ first, replacing $x$ by $x+1$, then multiply by $x$.

## Solution

$$T_1(a_0+a_1x+a_2x^{2}) = a_0+a_1(x+1)+a_2(x+1)^{2} = (a_0+a_1+a_2) + (a_1+2a_2)x + a_2x^{2}.$$
Multiplying by $x$,
$$(T_2 \circ T_1)(a_0+a_1x+a_2x^{2}) = (a_0+a_1+a_2)x + (a_1+2a_2)x^{2} + a_2x^{3}.$$
