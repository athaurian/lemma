---
id: "calc2-npc-lp-10-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan persamaan kurva ketinggian (level curve) dan sketsakan peta kontur (contour map) dari fungsi tersebut untuk nilai-nilai $z = c$ yang diberikan.

$$f(x,y) = x^2 - y^2, \qquad c = \{-4, -1, 0, 1, 4\}$$

## Hint

For each $c$, set $f(x,y) = c$ and recognize the conic. Factor $x^2 - y^2 = (x-y)(x+y)$ to see the asymptotes.

## Solution

A level curve is the set of points with $f(x,y) = c$, that is

$$x^2 - y^2 = c.$$

- $c = 0$: $x^2 = y^2$, so $y = x$ or $y = -x$: the two diagonals through the origin.
- $c > 0$: $\dfrac{x^2}{c} - \dfrac{y^2}{c} = 1$, a hyperbola opening left and right with vertices $(\pm\sqrt{c}, 0)$ and asymptotes $y = \pm x$. For $c = 1$ the vertices are $(\pm 1, 0)$, and for $c = 4$ they are $(\pm 2, 0)$.
- $c < 0$: writing $k = -c > 0$, $\dfrac{y^2}{k} - \dfrac{x^2}{k} = 1$, a hyperbola opening up and down with vertices $(0, \pm\sqrt{k})$ and the same asymptotes $y = \pm x$. For $c = -1$: $(0, \pm 1)$, and for $c = -4$: $(0, \pm 2)$.

So the contour map is a family of confocal hyperbolas sharing the asymptotes $y = \pm x$: the branches open left-right for $c > 0$ and up-down for $c < 0$, and $c = 0$ is the asymptote pair itself.

![Contour map of f(x,y) = x^2 - y^2 for c = -4, -1, 0, 1, 4](/diagrams/calc2-npc-lp-10-q01-fig1.svg)