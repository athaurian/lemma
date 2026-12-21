---
id: "alin-slides-03-1-spl-8-feb-2023-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 7
question_label: "Metode 2: Metode geometris"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Metode 2: Metode geometris.

Diberikan SPL dengan tiga persamaan dan tiga garis lurus
$$\begin{aligned} 2x + y &= 1 \\ 3x + 3y &= 3 \\ 10x + 2y &= 2 \end{aligned}$$

Tentukan solusinya. Solusi adalah titik potong semua garis, yaitu titik yang memenuhi semua persamaan.

## Hint

Each equation is a line. Solve the system pairwise, then check that the intersection point lies on the remaining line.

## Solution

Take the first two equations:
$$\begin{aligned} 2x + y &= 1 && (1) \\ 3x + 3y &= 3 && (2) \end{aligned}$$

Divide (2) by 3: $x + y = 1$. Subtract this from (1): $(2x + y) - (x + y) = 1 - 1$, so $x = 0$ and then $y = 1$.

Check $(0, 1)$ in the third equation: $10 \cdot 0 + 2 \cdot 1 = 2$, true.

All three lines pass through $(0, 1)$, so the solution is $x = 0$ and $y = 1$. The three lines are concurrent at that point.
