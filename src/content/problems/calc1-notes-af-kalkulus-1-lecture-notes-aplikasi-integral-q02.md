---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q02"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 2
question_label: "a"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q02.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "Only part a is printed on the slide."
---

## Problem

Find the volume of the solid obtained by rotating the region bounded by the following curves and rotated about the $x$-axis.

a. $y = x^2 - 4x + 5$, $x = 1$, and $x = 4$

## Hint

Complete the square to see that the parabola stays above the $x$-axis. Cross sections perpendicular to the axis of rotation are then disks.

## Solution

Write

$$y = x^2 - 4x + 5 = (x - 2)^2 + 1,$$

so $y \ge 1 > 0$ on $[1, 4]$. The region between the curve and the $x$-axis produces disks of radius $y(x)$, and

$$V = \pi \int_{1}^{4} \left(x^2 - 4x + 5\right)^2\,dx.$$

Expanding,

$$\left(x^2 - 4x + 5\right)^2 = x^4 - 8x^3 + 26x^2 - 40x + 25.$$

An antiderivative is

$$F(x) = \frac{x^5}{5} - 2x^4 + \frac{26x^3}{3} - 20x^2 + 25x.$$

At the endpoints,

$$F(4) = \frac{412}{15}, \qquad F(1) = \frac{178}{15}.$$

$$V = \pi \left(\frac{412}{15} - \frac{178}{15}\right) = \frac{234\pi}{15} = \boxed{\frac{78\pi}{5}}.$$
