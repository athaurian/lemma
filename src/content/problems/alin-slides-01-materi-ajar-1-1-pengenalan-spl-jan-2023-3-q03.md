---
id: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Pengenalan Sistem Persamaan Linear (Materi Ajar 1_1, Jan 2023)"
paper_slug: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3"
question_number: 3
question_label: "Metode eliminasi-substitusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/01_Materi Ajar 1_1 Pengenalan SPL Jan 2023 (3).pptx (slide 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Pengenalan SPL deck."
---

## Problem

Selesaikan sistem persamaan linear berikut dengan metode eliminasi-substitusi.
$$\begin{aligned} -2x + y + z &= 3 \\ x + 2y + 2z &= 11 \\ 3x + y + 5z &= 8 \end{aligned}$$

## Hint

Eliminate $x$ from two different pairs of equations, then eliminate one of the remaining variables from the two resulting equations.

## Solution

Label the equations
$$\begin{aligned} -2x + y + z &= 3 && (1) \\ x + 2y + 2z &= 11 && (2) \\ 3x + y + 5z &= 8 && (3) \end{aligned}$$

**Eliminate $x$ from (1) and (2).** Adding $2 \times (2)$ to (1):
$$(-2x + y + z) + (2x + 4y + 4z) = 3 + 22,$$
so $5y + 5z = 25$, that is
$$y + z = 5. \quad (4)$$

**Eliminate $x$ from (2) and (3).** Taking $3 \times (2)$ minus (3):
$$(3x + 6y + 6z) - (3x + y + 5z) = 33 - 8,$$
so
$$5y + z = 25. \quad (5)$$

**Eliminate $z$ from (4) and (5).** Subtracting (4) from (5) gives $4y = 20$, so $y = 5$.

**Substitute $y$.** From (4), $5 + z = 5$, so $z = 0$.

**Substitute $y$ and $z$.** From (2), $x + 10 + 0 = 11$, so $x = 1$.

The solution is $(x, y, z) = (1, 5, 0)$. Checking in (1): $-2 + 5 + 0 = 3$, and in (3): $3 + 5 + 0 = 8$, so both hold.
