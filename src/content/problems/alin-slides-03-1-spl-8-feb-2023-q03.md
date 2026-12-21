---
id: "alin-slides-03-1-spl-8-feb-2023-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 3
question_label: "Contoh (slide 15)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
  - "The slide's printed check for (0, 2) reads \"1x0 + 2x1 = 3 (F)\", which transposes the coordinates. The direct substitution gives 0 + 2 = 2, not 3."
---

## Problem

Contoh. Diberikan SPL
$$\begin{aligned} x + y &= 3 \\ 2x - y &= 0 \end{aligned}$$

Solusi yang diberikan: $x = 1$, $y = 2$, atau ditulis $(1, 2)$. Periksa apakah $(0, 2)$ juga merupakan penyelesaian.

## Hint

A pair $(x, y)$ is a solution only when it satisfies both equations at the same time.

## Solution

For $(1, 2)$:
- $x + y = 1 + 2 = 3$, true.
- $2x - y = 2 \cdot 1 - 2 = 0$, true.

So $(1, 2)$ is a solution.

For $(0, 2)$:
- $x + y = 0 + 2 = 2 \neq 3$.
- $2x - y = 2 \cdot 0 - 2 = -2 \neq 0$.

The first equation already fails, so $(0, 2)$ is not a solution. The solution is unique: the two lines meet only at $(1, 2)$.
