---
id: "calc2-npc-lp-11-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

13. Diberikan $z = \frac{x^{2}-2y}{x+y^{2}}$. berubah dari titik $(2, 1)$ ke titik $(2 + \frac{1}{5}, 1 - \frac{1}{10})$

## Hint

Compute $\Delta z$ from the two exact function values. For $dz$, use the quotient rule to get $z_{x}$ and $z_{y}$ at $(2,1)$.

## Solution

Here $(x_{0}, y_{0}) = (2, 1)$ and $(x_{1}, y_{1}) = \left(\frac{11}{5}, \frac{9}{10}\right)$, so $\Delta x = \frac{1}{5}$ and $\Delta y = -\frac{1}{10}$. Since $z(2,1) = \frac{2}{3}$ and

$$z\left(\frac{11}{5}, \frac{9}{10}\right) = \frac{\frac{121}{25} - \frac{9}{5}}{\frac{11}{5} + \frac{81}{100}} = \frac{\frac{76}{25}}{\frac{301}{100}} = \frac{304}{301},$$

the exact change is

$$\Delta z = \frac{304}{301} - \frac{2}{3} = \frac{310}{903} \approx 0.3433.$$

For the differential,

$$z_{x} = \frac{2x(x+y^{2}) - (x^{2}-2y)}{(x+y^{2})^{2}}, \qquad z_{y} = \frac{-2(x+y^{2}) - (x^{2}-2y)\cdot 2y}{(x+y^{2})^{2}},$$

so at $(2,1)$ we have $z_{x} = \frac{10}{9}$ and $z_{y} = -\frac{10}{9}$. Therefore

$$dz = \frac{10}{9}\cdot\frac{1}{5} - \frac{10}{9}\cdot\left(-\frac{1}{10}\right) = \frac{2}{9} + \frac{1}{9} = \frac{1}{3} \approx 0.3333.$$