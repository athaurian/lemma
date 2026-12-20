---
id: "calc2-npc-lp-10-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan persamaan kurva ketinggian (level curve) dan sketsakan peta kontur (contour map) dari fungsi tersebut untuk nilai-nilai $z = c$ yang diberikan.

$$f(x,y) = \sin(x) - y, \qquad c = \{-1, 0, 1\}$$

## Hint

Solve for $y$: the level curves are the graph of the sine function shifted vertically by $-c$.

## Solution

Setting $f(x,y) = c$,

$$\sin(x) - y = c \quad\Longrightarrow\quad y = \sin(x) - c.$$

Each level curve is a sine wave of period $2\pi$ and amplitude $1$, shifted vertically:

- $c = -1$: $y = \sin(x) + 1$
- $c = 0$: $y = \sin(x)$
- $c = 1$: $y = \sin(x) - 1$

The three curves are congruent sine waves, one unit apart vertically, so the contour map is a stack of them.

![Contour map of f(x,y) = sin(x) - y for c = -1, 0, 1](/diagrams/calc2-npc-lp-10-q06-fig1.svg)