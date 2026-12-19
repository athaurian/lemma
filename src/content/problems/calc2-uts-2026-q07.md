---
id: "calc2-uts-2026-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 7
question_label: "7"
points: 10
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 8)"
rubric_files: []
has_diagram: true
---

## Problem

Tentukan persamaan parabola yang melalui titik $(-3,3)$, verteks di titik pusat $(0,0)$, dan terbuka ke kiri. Berikan sketsa dari parabola berdasarkan deskripsi tersebut.

## Hint

A parabola with vertex at the origin opening to the left has equation $y^2 = -4px$ with $p > 0$. Substitute the given point to find $p$, then locate the focus and the directrix for the sketch.

## Solution

A parabola with vertex at $(0,0)$ opening to the left has the form
$$y^2 = -4px, \qquad p > 0,$$
with focus $(-p,0)$ and directrix $x = p$. Because $(-3,3)$ lies on the parabola,
$$3^2 = -4p(-3) \implies 9 = 12p \implies p = \frac34.$$
Hence the equation is
$$\boxed{y^2 = -3x},$$
equivalently $x = -\dfrac{y^2}{3}$.

**Sketch.** The curve is symmetric about the $x$-axis, has vertex $(0,0)$, opens along the negative $x$-axis, and passes through $(-3,3)$ and $(-3,-3)$. The focus is $\left(-\frac34, 0\right)$ and the directrix is the line $x = \frac34$.

![Parabola y^2 = -3x with vertex at the origin, opening left, passing through (-3, 3), with focus at (-3/4, 0) and directrix x = 3/4](/diagrams/calc2-uts-2026-q07-fig1.svg)
