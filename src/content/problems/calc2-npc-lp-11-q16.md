---
id: "calc2-npc-lp-11-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

16. Diberikan $z = \ln(x^{2} + y^{2})$. berubah dari titik $(1, 2)$ ke titik $(1 + \frac{3}{100}, 2 - \frac{1}{50})$

## Hint

Use $\ln a - \ln b = \ln\frac{a}{b}$ to write $\Delta z$ as a single logarithm, and $z_{x} = \frac{2x}{x^{2}+y^{2}}$, $z_{y} = \frac{2y}{x^{2}+y^{2}}$.

## Solution

Here $(x_{0}, y_{0}) = (1, 2)$ and $(x_{1}, y_{1}) = \left(\frac{103}{100}, \frac{99}{50}\right)$, so $\Delta x = \frac{3}{100}$ and $\Delta y = -\frac{1}{50}$. Since $x_{0}^{2} + y_{0}^{2} = 5$ and

$$x_{1}^{2} + y_{1}^{2} = \frac{10609}{10000} + \frac{39204}{10000} = \frac{49813}{10000},$$

the exact change is

$$\Delta z = \ln\frac{49813}{10000} - \ln 5 = \ln\frac{49813}{50000} \approx -0.003747.$$

For the differential, at $(1,2)$ we have $z_{x} = \frac{2}{5}$ and $z_{y} = \frac{4}{5}$. Therefore

$$dz = \frac{2}{5}\cdot\frac{3}{100} + \frac{4}{5}\cdot\left(-\frac{1}{50}\right) = \frac{6}{500} - \frac{8}{500} = -\frac{1}{250} = -0.004.$$