---
id: "alin-notes-1-a-sistem-persamaan-linear-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 8
question_label: "Cara 2: Metode geometris"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 24)"
rubric_files: []
has_diagram: true
---

## Problem

Cara 2: Metode geometris

a.

$$\begin{aligned} 2x + y &= 4 \\ \tfrac{1}{2}x - y &= -1\tfrac{1}{2} \end{aligned}$$

b.

$$\begin{aligned} 2x + 3y &= 5 \\ x + 1\tfrac{1}{2}y &= 2\tfrac{1}{2} \end{aligned}$$

c.

$$\begin{aligned} -x + y &= 4 \\ x - y &= 2 \end{aligned}$$

## Hint

Draw each pair of lines from its intercepts. Two lines can meet at one point, coincide, or be parallel.

## Solution

**a.** For $2x + y = 4$ the intercepts are $(0, 4)$ and $(2, 0)$. For $\tfrac{1}{2}x - y = -1\tfrac{1}{2}$ they are $(0, \tfrac{3}{2})$ and $(-3, 0)$.

The lines have different slopes, so they meet at exactly one point. From $y = 4 - 2x$ and $y = \tfrac{1}{2}x + \tfrac{3}{2}$ we get $4 - 2x = \tfrac{1}{2}x + \tfrac{3}{2}$, hence $\tfrac{5}{2} = \tfrac{5}{2}x$ and $x = 1$, $y = 2$. The lines meet at $(1, 2)$: berpotongan di satu titik.

![Graph of 2x+y=4 and half x - y = -1.5 crossing at (1,2)](/diagrams/alin-notes-1-a-sistem-persamaan-linear-q08-fig1.svg)

**b.** Multiply $x + 1\tfrac{1}{2}y = 2\tfrac{1}{2}$ by $2$: $2x + 3y = 5$, which is exactly the first equation. Both equations describe the same line through $(0, \tfrac{5}{3})$ and $(\tfrac{5}{2}, 0)$.

The lines coincide, so every point of the line is a solution: berimpit.

![Graph of the coincident lines 2x+3y=5 and x+1.5y=2.5](/diagrams/alin-notes-1-a-sistem-persamaan-linear-q08-fig2.svg)

**c.** Write both in slope-intercept form: $-x + y = 4 \implies y = x + 4$, and $x - y = 2 \implies y = x - 2$. The slopes are equal and the intercepts differ, so the lines are parallel and never meet. The system has no solution: sejajar.

![Graph of the parallel lines -x+y=4 and x-y=2](/diagrams/alin-notes-1-a-sistem-persamaan-linear-q08-fig3.svg)
