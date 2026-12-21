---
id: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.1 Pengenalan SPL (Agt 2023)"
paper_slug: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023"
question_number: 7
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_1 Pengenalan SPL Agt 2023.pdf (p. 16)"
rubric_files: []
has_diagram: true
---

## Problem

Contoh 4: menerapkan metode geometris

Penyelesaian dengan metode geometris:

c.

$$\begin{aligned} x + 4y &= 4 \\ x + y &= 2 \end{aligned}$$

d.

$$\begin{aligned} x - 2y &= 4 \\ 4y - 2x &= 4 \end{aligned}$$

## Hint

Draw each line from its intercepts. Two lines that cross give one solution, coincident lines give infinitely many, and parallel lines give none.

## Solution

**c.** For $x + 4y = 4$ the intercepts are $(0, 1)$ and $(4, 0)$. For $x + y = 2$ they are $(0, 2)$ and $(2, 0)$.

Subtracting the second equation from the first gives $3y = 2$, so $y = \frac{2}{3}$. Then $x = 2 - y = \frac{4}{3}$. The lines meet at exactly one point, so the unique solution is $(x, y) = \left(\frac{4}{3}, \frac{2}{3}\right)$.

![Graph of x + 4y = 4 and x + y = 2 crossing at (4/3, 2/3)](/diagrams/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q07-fig1.svg)

**d.** For $x - 2y = 4$ the intercepts are $(0, -2)$ and $(4, 0)$. For $4y - 2x = 4$ they are $(0, 1)$ and $(-2, 0)$.

Divide $4y - 2x = 4$ by $-2$: $x - 2y = -2$. The left side is the same as in the first equation, but the constants $4$ and $-2$ differ, so the lines are parallel and do not meet. The system has no solution.

![Graph of the parallel lines x - 2y = 4 and 4y - 2x = 4](/diagrams/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q07-fig2.svg)
