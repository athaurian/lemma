---
id: "calc2-npc-lp-10-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan persamaan kurva ketinggian (level curve) dan sketsakan peta kontur (contour map) dari fungsi tersebut untuk nilai-nilai $z = c$ yang diberikan.

$$f(x,y) = x^2 + y^2, \qquad c = \{1, 2, 3, 4, 5\}$$

## Hint

Set $f(x,y) = c$ and complete the squares: the sum of two squares is a circle.

## Solution

Setting $f(x,y) = c$ gives

$$x^2 + y^2 = c,$$

which is a circle centered at the origin with radius $\sqrt{c}$ (all the given values of $c$ are positive).

- $c = 1$: radius $1$
- $c = 2$: radius $\sqrt{2}$
- $c = 3$: radius $\sqrt{3}$
- $c = 4$: radius $2$
- $c = 5$: radius $\sqrt{5}$

The contour map is a family of concentric circles centered at the origin whose radii grow like $\sqrt{c}$, so the rings get closer together as you move outward.

![Contour map of f(x,y) = x^2 + y^2 for c = 1, 2, 3, 4, 5](/diagrams/calc2-npc-lp-10-q02-fig1.svg)