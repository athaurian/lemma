---
id: "calc2-npc-lp-10-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan persamaan kurva ketinggian (level curve) dan sketsakan peta kontur (contour map) dari fungsi tersebut untuk nilai-nilai $z = c$ yang diberikan.

$$f(x,y) = 16 - x^2 - y^2, \qquad c = \{0, 7, 12, 4, 20\}$$

## Hint

Setting $f(x,y) = c$ gives $x^2 + y^2 = 16 - c$. The right-hand side must be non-negative for a real curve to exist.

## Solution

Setting $f(x,y) = c$,

$$16 - x^2 - y^2 = c \quad\Longrightarrow\quad x^2 + y^2 = 16 - c,$$

a circle centered at the origin, provided $16 - c \ge 0$.

- $c = 0$: $x^2 + y^2 = 16$, radius $4$
- $c = 7$: $x^2 + y^2 = 9$, radius $3$
- $c = 12$: $x^2 + y^2 = 4$, radius $2$
- $c = 4$: $x^2 + y^2 = 12$, radius $2\sqrt{3} \approx 3.46$
- $c = 20$: $x^2 + y^2 = -4$, which has no real points, so this level curve is empty

The contour map consists of four concentric circles centered at the origin, with the circle for $c = 20$ absent. Larger $c$ gives a smaller radius.

![Contour map of f(x,y) = 16 - x^2 - y^2 for c = 0, 4, 7, 12 (c = 20 is empty)](/diagrams/calc2-npc-lp-10-q03-fig1.svg)