---
id: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Pengenalan Sistem Persamaan Linear (Materi Ajar 1_1, Jan 2023)"
paper_slug: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3"
question_number: 5
question_label: "Metode geometris"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/01_Materi Ajar 1_1 Pengenalan SPL Jan 2023 (3).pptx (slide 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Pengenalan SPL deck."
  - "The slide annotates part a with the point (0,-3/2), which satisfies neither printed equation: it belongs to 1/2 x + y = -3/2. Its printed intersection (-29/3,-10/3) satisfies only 1/2 x - y = -1 1/2, while the true intersection is (1,2). The problem statement keeps the printed equations."
---

## Problem

Tentukan penyelesaian tiap sistem persamaan linear berikut dengan metode geometris.

a. $2x + y = 4$ dan $\frac{1}{2}x - y = -1\frac{1}{2}$

b. $2x + 3y = 5$ dan $x + 1\frac{1}{2}y = 2\frac{1}{2}$

c. $-x + y = 4$ dan $x - y = 2$

## Hint

Draw each line from its two intercepts. Two lines either meet in one point, coincide, or are parallel and never meet.

## Solution

**a.** The line $2x + y = 4$ has intercepts $(0, 4)$ and $(2, 0)$. The line $\frac{1}{2}x - y = -\frac{3}{2}$ has intercepts $(0, \frac{3}{2})$ and $(-3, 0)$. Solving the pair: adding the equations gives $\frac{5}{2}x = \frac{5}{2}$, so $x = 1$ and $y = 2$. The lines meet at exactly one point, $(1, 2)$, so the system has the unique solution $(1, 2)$.

**b.** Multiply the second equation by 2: $2x + 3y = 5$, which is exactly the first equation. The two lines coincide, with intercepts $\left(0, \frac{5}{3}\right)$ and $\left(\frac{5}{2}, 0\right)$. Every point on the line is a solution, so the system has infinitely many solutions, namely all $(x, y)$ with $2x + 3y = 5$.

**c.** Rewrite the equations as $y = x + 4$ and $y = x - 2$. Both lines have slope 1 but different intercepts, so they are parallel and distinct. The system is inconsistent and has no solution.
