---
id: "alin-notes-1-a-sistem-persamaan-linear-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 7
question_label: "Metode 2: Metode geometris"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 21)"
rubric_files: []
has_diagram: true
---

## Problem

Metode 2: Metode geometris

$$\begin{aligned} 2x + y &= 1 \\ 3x + 3y &= 3 \\ 10x + 2y &= 2 \end{aligned}$$

Solusi adalah titik potong semua garis, yaitu titik yang memenuhi semua persamaan.

## Hint

Each equation is a line. Write all three in the form $y = mx + c$ and look for a point that lies on all of them.

## Solution

Solve each equation for $y$:

$$\begin{aligned} 2x + y = 1 &\implies y = 1 - 2x \\ 3x + 3y = 3 &\implies y = 1 - x \\ 10x + 2y = 2 &\implies y = 1 - 5x \end{aligned}$$

The first two lines meet where $1 - 2x = 1 - x$, so $x = 0$ and $y = 1$. The third line also passes through $(0, 1)$, since $10(0) + 2(1) = 2$.

All three lines pass through $(0, 1)$, so the solution is $(x, y) = (0, 1)$.

![Three lines 2x+y=1, 3x+3y=3 and 10x+2y=2 meeting at (0,1)](/diagrams/alin-notes-1-a-sistem-persamaan-linear-q07-fig1.svg)
