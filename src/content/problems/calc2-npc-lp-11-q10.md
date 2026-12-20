---
id: "calc2-npc-lp-11-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The source prints $x = x^{2} + 3xy - y^{2}$ for item 10. It is transcribed verbatim and read as $z = f(x,y)$ in the solution, following the section instruction."
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

10. Diberikan $x = x^{2} + 3xy - y^{2}$. berubah dari titik $(2, 3)$ ke titik $(2 + \frac{1}{10}, 3 - \frac{1}{10})$

## Hint

Use $\Delta z = f(x_{1}, y_{1}) - f(x_{0}, y_{0})$ and $dz = f_{x}(x_{0}, y_{0})\Delta x + f_{y}(x_{0}, y_{0})\Delta y$.

## Solution

The statement prints $x = x^{2} + 3xy - y^{2}$, which is read as $z = f(x,y) = x^{2} + 3xy - y^{2}$ following the section instruction. Here $(x_{0}, y_{0}) = (2, 3)$ and $(x_{1}, y_{1}) = \left(\frac{21}{10}, \frac{29}{10}\right)$, so $\Delta x = \frac{1}{10}$ and $\Delta y = -\frac{1}{10}$.

The exact change is

$$\Delta z = f\left(\frac{21}{10}, \frac{29}{10}\right) - f(2, 3) = \frac{1427}{100} - 13 = \frac{127}{100} = 1.27.$$

For the differential, $f_{x} = 2x + 3y$ and $f_{y} = 3x - 2y$, so at $(2,3)$ we have $f_{x} = 13$ and $f_{y} = 0$. Hence

$$dz = 13\cdot\frac{1}{10} + 0\cdot\left(-\frac{1}{10}\right) = \frac{13}{10} = 1.3.$$