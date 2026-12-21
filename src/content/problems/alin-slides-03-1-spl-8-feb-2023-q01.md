---
id: "alin-slides-03-1-spl-8-feb-2023-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 1
question_label: "Linier atau bukan linier?"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the 03_1 SPL deck."
---

## Problem

Linier atau bukan linier?

- $x + 2y + 3z = 10$, unknown $x, y, z$
- $y = k + e^t$, unknown $y, t$, dengan $k$ konstanta
- $a + 2b + ac = 10$, unknown $a, b, c$

## Hint

A linear equation has the form $a_1x_1 + \dots + a_nx_n = b$, where each variable appears only to the first power, with no products of variables and no function applied to a variable.

## Solution

A linear equation in the unknowns $x_1, \dots, x_n$ is an equation
$$a_1x_1 + a_2x_2 + \dots + a_nx_n = b$$
with real constants $a_1, \dots, a_n$ and $b$. Every term is either a constant or a constant times one variable to the first power.

- $x + 2y + 3z = 10$: linear in $x, y, z$, with coefficients $1, 2, 3$ and $b = 10$.
- $y = k + e^t$: not linear, because the unknown $t$ occurs in the exponent $e^t$, which is not a constant times $t$. Here $y$ and $t$ are the unknowns and $k$ is a constant.
- $a + 2b + ac = 10$: not linear, because $ac$ is a product of two unknowns.

So only $x + 2y + 3z = 10$ is linear.
