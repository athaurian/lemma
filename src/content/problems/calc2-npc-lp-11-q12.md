---
id: "calc2-npc-lp-11-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

12. Diberikan $z = \frac{x^{2}+y}{x+y}$. berubah dari titik $(1, 2)$ ke titik $(1 - \frac{1}{10}, 2 + \frac{1}{5})$

## Hint

The starting point gives $z(1,2) = 1$. Compute the new value exactly, then compare with the linear approximation.

## Solution

Here $(x_{0}, y_{0}) = (1, 2)$ and $(x_{1}, y_{1}) = \left(\frac{9}{10}, \frac{11}{5}\right)$, so $\Delta x = -\frac{1}{10}$ and $\Delta y = \frac{1}{5}$. Since $z(1,2) = 1$ and

$$z\left(\frac{9}{10}, \frac{11}{5}\right) = \frac{\frac{81}{100} + \frac{11}{5}}{\frac{31}{10}} = \frac{\frac{301}{100}}{\frac{310}{100}} = \frac{301}{310},$$

the exact change is

$$\Delta z = \frac{301}{310} - 1 = -\frac{9}{310} \approx -0.02903.$$

For the differential,

$$z_{x} = \frac{2x(x+y) - (x^{2}+y)}{(x+y)^{2}}, \qquad z_{y} = \frac{(x+y) - (x^{2}+y)}{(x+y)^{2}},$$

so at $(1,2)$ we have $z_{x} = \frac{1}{3}$ and $z_{y} = 0$. Therefore

$$dz = \frac{1}{3}\left(-\frac{1}{10}\right) + 0\cdot\frac{1}{5} = -\frac{1}{30} \approx -0.03333.$$