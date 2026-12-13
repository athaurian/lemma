---
id: "calc1-uas-2025-q03"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2025/2026)"
paper_slug: "calc1-uas-2025"
question_number: 3
question_label: "3"
points: 15
language: "id"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2025-q03.py"
source_files:
  - "calc_01/exams/uas-2025/uas_2025_official.pdf (p. 6)"
  - "calc_01/exams/uas-2025/uas_2025_soal.pdf (p. 6)"
rubric_files: []
has_diagram: true
diagram_fallback: true
---

## Problem

Hitung luas daerah yang diapit oleh kurva fungsi $y = \frac{25}{4} - x^2$ dan $y = |2x| - 5$ seperti yang diperlihatkan pada gambar di bawah ini.

![Graph of the parabola y = 25/4 - x^2 and the V-shaped curve y = |2x| - 5 with the enclosed region](/diagrams/calc1-uas-2025-q03-fig1-fallback.png)

## Hint

Find the intersection points first, then integrate the difference (parabola minus V-shaped curve). The region is symmetric about the $y$-axis, and the corner of $|2x|$ sits at $x = 0$.

## Solution

The curves meet where

$$\frac{25}{4} - x^2 = |2x| - 5.$$

For $x \ge 0$ this becomes $x^2 + 2x - \frac{45}{4} = 0$, that is $4x^2 + 8x - 45 = (2x-5)(2x+9) = 0$, which gives $x = \frac{5}{2}$ (the root $-\frac{9}{2}$ is not in $x \ge 0$). By symmetry, the left intersection is $x = -\frac{5}{2}$, so the curves meet at $\left(\pm\frac{5}{2}, 0\right)$.

On the interval between these points the parabola is the upper curve. Using the symmetry about the $y$-axis and splitting off the absolute value for $x \ge 0$,

$$\text{Luas} = \int_{-5/2}^{5/2} \left[\left(\frac{25}{4}-x^2\right) - (|2x|-5)\right]dx = 2\int_0^{5/2}\left(\frac{45}{4} - x^2 - 2x\right)dx.$$

Evaluating,

$$= 2\left[\frac{45}{4}x - \frac{x^3}{3} - x^2\right]_0^{5/2} = 2\left(\frac{225}{8} - \frac{125}{24} - \frac{25}{4}\right) = 2\cdot\frac{50}{3} = \boxed{\frac{100}{3}}.$$
