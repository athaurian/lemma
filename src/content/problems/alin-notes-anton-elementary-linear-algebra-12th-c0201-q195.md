---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 195
question_label: "19"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $p_1 = 1 + x^2$, $p_2 = 1 + x + x^2$, and $q_1 = 2x$, $q_2 = 1 + x^2$. Use Theorem 4.3.2 to show that $\operatorname{span}\{p_1, p_2\} = \operatorname{span}\{q_1, q_2\}$.

## Hint

Express each $p$ as a combination of the $q$'s and each $q$ as a combination of the $p$'s.

## Solution

$$p_1 = 0q_1 + q_2, \qquad p_2 = \tfrac{1}{2}q_1 + q_2,$$
$$q_1 = -2p_1 + 2p_2, \qquad q_2 = p_1 + 0p_2.$$
Since each set is expressible in terms of the other, Theorem 4.3.2 gives $\operatorname{span}\{p_1, p_2\} = \operatorname{span}\{q_1, q_2\}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): $p_1 = 0q_1 + q_2$, $p_2 = \tfrac{1}{2}q_1 + q_2$; $q_1 = -2p_1 + 2p_2$, $q_2 = p_1 + 0p_2$
