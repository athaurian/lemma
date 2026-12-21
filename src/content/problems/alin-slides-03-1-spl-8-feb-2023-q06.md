---
id: "alin-slides-03-1-spl-8-feb-2023-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 6
question_label: "Metode 1: Eliminasi-Substitusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Metode 1: Eliminasi-Substitusi.

Diberikan SPL
$$\begin{aligned} 2x + 2y &= 10 && (1) \\ x + 2y &= 7 && (2) \end{aligned}$$

Kalikan persamaan (2) dengan $-2$, kemudian jumlahkan dengan persamaan (1). Selesaikan SPL tersebut.

## Hint

Adding a scalar times one equation to another preserves the solution set. Choose the scalar so that $x$ cancels.

## Solution

Multiply (2) by $-2$:
$$-2x - 4y = -14.$$

Add this to (1):
$$\begin{aligned} 2x + 2y &= 10 \\ -2x - 4y &= -14 \\ \hline -2y &= -4 \end{aligned}$$
so $y = 2$.

Substitute $y = 2$ into (1):
$$2x + 2 \cdot 2 = 10 \implies 2x = 6 \implies x = 3.$$

Check in (2): $3 + 4 = 7$, true. The solution is $(x, y) = (3, 2)$.

Note: adding two equations replaces one of them by their sum. It does not delete both originals. The system after the operation is equivalent to the original one.
