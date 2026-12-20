---
id: "calc2-npc-lp-10-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan persamaan kurva ketinggian (level curve) dan sketsakan peta kontur (contour map) dari fungsi tersebut untuk nilai-nilai $z = c$ yang diberikan.

$$f(x,y) = \ln(x^2 + y^2), \qquad c = \{-2, -1, 0, 1, 2\}$$

## Hint

$\ln(x^2+y^2) = c$ is equivalent to $x^2 + y^2 = e^c$. The domain of $f$ is the plane minus the origin.

## Solution

The domain is $(x,y) \neq (0,0)$. Setting $f(x,y) = c$ and exponentiating both sides,

$$\ln(x^2 + y^2) = c \quad\Longrightarrow\quad x^2 + y^2 = e^c,$$

concentric circles centered at the origin with radius $\sqrt{e^c} = e^{c/2}$:

- $c = -2$: radius $e^{-1} \approx 0.37$
- $c = -1$: radius $e^{-1/2} \approx 0.61$
- $c = 0$: radius $1$
- $c = 1$: radius $e^{1/2} \approx 1.65$
- $c = 2$: radius $e \approx 2.72$

Equally spaced values of $c$ therefore give circles whose radii grow geometrically, so the rings get farther apart as you move outward.

![Contour map of f(x,y) = ln(x^2 + y^2) for c = -2, -1, 0, 1, 2](/diagrams/calc2-npc-lp-10-q05-fig1.svg)