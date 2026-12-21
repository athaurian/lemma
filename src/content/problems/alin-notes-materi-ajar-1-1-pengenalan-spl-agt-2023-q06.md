---
id: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.1 Pengenalan SPL (Agt 2023)"
paper_slug: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023"
question_number: 6
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_1 Pengenalan SPL Agt 2023.pdf (p. 15)"
rubric_files: []
has_diagram: true
---

## Problem

Contoh 3: menerapkan metode geometris

Penyelesaian spl dengan metode geometris:

a.

$$\begin{aligned} 2x + y &= 4 \\ x - y &= 2 \end{aligned}$$

b.

$$\begin{aligned} 2x + y &= 2 \\ 4x + 2y &= 4 \end{aligned}$$

## Hint

Draw each line from its intercepts. Two lines that cross give one solution, coincident lines give infinitely many, and parallel lines give none.

## Solution

**a.** For $2x + y = 4$ the intercepts are $(0, 4)$ and $(2, 0)$. For $x - y = 2$ they are $(0, -2)$ and $(2, 0)$.

Both lines pass through $(2, 0)$, and their slopes differ ($-2$ and $1$). The lines meet at exactly one point, so the unique solution is $(x, y) = (2, 0)$.

![Graph of 2x + y = 4 and x - y = 2 crossing at (2,0)](/diagrams/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q06-fig1.svg)

**b.** For $2x + y = 2$ the intercepts are $(0, 2)$ and $(1, 0)$. The second equation is $4x + 2y = 4$, which is twice $2x + y = 2$, so it describes the same line.

The two equations coincide, so every point on the line is a solution and the system has infinitely many solutions.

![Graph of the coincident lines 2x + y = 2 and 4x + 2y = 4](/diagrams/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q06-fig2.svg)
