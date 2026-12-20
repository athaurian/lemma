---
id: "calc2-npc-lp-11-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

18. Diberikan $z = x^{y}$. berubah dari titik $(2, 3)$ ke titik $(2 + \frac{1}{100}, 3 - \frac{1}{100})$

## Hint

$z(2,3) = 8$. For $dz$, use $z_{x} = yx^{y-1}$ and $z_{y} = x^{y}\ln(x)$.

## Solution

Here $(x_{0}, y_{0}) = (2, 3)$ and $(x_{1}, y_{1}) = \left(\frac{201}{100}, \frac{299}{100}\right)$, so $\Delta x = \frac{1}{100}$ and $\Delta y = -\frac{1}{100}$. Since $z(2,3) = 8$,

$$\Delta z = \left(\frac{201}{100}\right)^{299/100} - 8 \approx 0.064106.$$

For the differential, at $(2,3)$ we have $z_{x} = 3\cdot 2^{2} = 12$ and $z_{y} = 8\ln 2$. Therefore

$$dz = 12\cdot\frac{1}{100} + 8\ln(2)\cdot\left(-\frac{1}{100}\right) = \frac{3 - 2\ln 2}{25} \approx 0.064548.$$