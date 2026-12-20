---
id: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Pengenalan Sistem Persamaan Linear (Materi Ajar 1_1, Jan 2023)"
paper_slug: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3"
question_number: 1
question_label: "Persamaan linier"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/01_Materi Ajar 1_1 Pengenalan SPL Jan 2023 (3).pptx (slide 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Pengenalan SPL deck."
---

## Problem

Tentukan persamaan mana persamaan linier dan yang bukan.

- $xy + z = 2$
- $2x + 3y = 9$
- $y = \sin x + \cos y$
- $y + x = z$
- $x \log z = y$

## Hint

Recall the definition: a linear equation has the form $a_1x_1 + \dots + a_nx_n = b$, so each variable appears to the first power, with no products of variables and no functions applied to a variable.

## Solution

A linear equation in the variables $x_1, \dots, x_n$ is an equation
$$a_1x_1 + a_2x_2 + \dots + a_nx_n = b$$
where $a_1, \dots, a_n$ and $b$ are real constants. Equivalently, every term is either a constant or a constant times a single variable to the first power.

- $2x + 3y = 9$: linear, with $a_1 = 2$, $a_2 = 3$, $b = 9$.
- $y + x = z$: linear, since rewriting it as $x + y - z = 0$ puts it in the standard form.
- $xy + z = 2$: not linear, because $xy$ is a product of two variables.
- $y = \sin x + \cos y$: not linear, because $\sin x$ is a nonlinear function of $x$ and $\cos y$ is a nonlinear function of $y$.
- $x \log z = y$: not linear, because $x$ multiplies the nonlinear expression $\log z$.

So the linear equations are $2x + 3y = 9$ and $y + x = z$, while $xy + z = 2$, $y = \sin x + \cos y$, and $x \log z = y$ are not linear.
