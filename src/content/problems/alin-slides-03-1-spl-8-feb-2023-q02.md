---
id: "alin-slides-03-1-spl-8-feb-2023-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 2
question_label: "Linier atau tidak linier?"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the 03_1 SPL deck."
---

## Problem

Linier atau tidak linier?

- $2y + \sin(\pi x) = 1$
- $z = \sin x - y$
- $ax + 2y + 5z = 0$
- $y = mx + c$

## Hint

Check each variable term: it must be a constant times a single variable to the first power. Products of unknowns and functions such as $\sin$ of an unknown break linearity.

## Solution

A linear equation in the unknowns is a sum of constant multiples of the unknowns equal to a constant.

- $2y + \sin(\pi x) = 1$: not linear, because $\sin(\pi x)$ is a nonlinear function of the unknown $x$.
- $z = \sin x - y$: not linear, because of $\sin x$. Rewritten as $\sin x - y - z = 0$ it still contains the nonlinear term $\sin x$.
- $ax + 2y + 5z = 0$: linear in $x, y, z$ when $a$ is treated as a constant coefficient.
- $y = mx + c$: linear in $x, y$ when $m$ and $c$ are constants. Rewritten as $mx - y + c = 0$.

So the linear equations are $ax + 2y + 5z = 0$ and $y = mx + c$.
