---
id: "alin-slides-03-1-spl-8-feb-2023-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 15
question_label: "Spl: tepat satu penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 70)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Spl: tepat satu penyelesaian. Diberikan SPL
$$\begin{aligned} x_1 + x_2 + 8x_3 &= 3 \\ x_1 + x_2 &= -5 \\ 2x_1 + 2x_3 &= -8 \\ 3x_1 + x_2 + 2x_3 &= -13 \end{aligned}$$

Tentukan penyelesaiannya dan bentuk EBT matriks augmented.

## Hint

The system is over-determined, so solve part of it and check the remaining equation. The first two equations already give $x_3$.

## Solution

From (1) and (2): $(x_1 + x_2) + 8x_3 = 3$ with $x_1 + x_2 = -5$, so
$$-5 + 8x_3 = 3 \implies x_3 = 1.$$

From (3): $2x_1 + 2 \cdot 1 = -8 \implies 2x_1 = -10 \implies x_1 = -5$.

From (2): $-5 + x_2 = -5 \implies x_2 = 0$.

Check in (4): $3(-5) + 0 + 2 \cdot 1 = -15 + 2 = -13$, true.

The augmented matrix reduces as
$$\left[\begin{array}{ccc|c} 1 & 1 & 8 & 3 \\ 1 & 1 & 0 & -5 \\ 2 & 0 & 2 & -8 \\ 3 & 1 & 2 & -13 \end{array}\right] \sim \left[\begin{array}{ccc|c} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right],$$
so the reduced row echelon form is
$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

There are three pivots and no free variable, so the solution is unique: $x_1 = -5$, $x_2 = 0$, $x_3 = 1$.
