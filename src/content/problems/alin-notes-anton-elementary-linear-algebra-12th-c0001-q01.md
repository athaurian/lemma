---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the equation is linear in $x_1$, $x_2$, and $x_3$.

a. $x_1 + 5x_2 - \sqrt{2}\,x_3 = 1$

b. $x_1 + 3x_2 + x_1x_3 = 2$

c. $x_1 = -7x_2 + 3x_3$

d. $x_1^{-2} + x_2 + 8x_3 = 5$

e. $x_1^{3/5} - 2x_2 + x_3 = 4$

f. $\pi x_1 - \sqrt{2}\,x_2 = 7^{1/3}$

## Hint

A linear equation has the form $a_1x_1 + a_2x_2 + \cdots + a_nx_n = b$: every variable occurs to the first power, multiplied only by a constant.

## Solution

a. Linear: each variable occurs to the first power with a constant coefficient.

b. Not linear: $x_1x_3$ is a product of two variables.

c. Linear: rearranging gives $x_1 + 7x_2 - 3x_3 = 0$, all first powers.

d. Not linear: $x_1^{-2} = 1/x_1^2$ puts a variable in a denominator.

e. Not linear: $x_1^{3/5}$ is a fractional power of a variable.

f. Linear: $\pi$ and $\sqrt{2}$ are constants, so this has the form $a_1x_1 + a_2x_2 = b$.
