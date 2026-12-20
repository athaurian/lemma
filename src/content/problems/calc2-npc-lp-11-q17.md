---
id: "calc2-npc-lp-11-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

17. Diberikan $z = \sqrt{x^{2} + 3y}$. berubah dari titik $(4, 3)$ ke titik $(4 - \frac{1}{50}, 3 + \frac{1}{25})$

## Hint

$z(4,3) = 5$. For $dz$, use $z_{x} = \frac{x}{\sqrt{x^{2}+3y}}$ and $z_{y} = \frac{3}{2\sqrt{x^{2}+3y}}$.

## Solution

Here $(x_{0}, y_{0}) = (4, 3)$ and $(x_{1}, y_{1}) = \left(\frac{199}{50}, \frac{76}{25}\right)$, so $\Delta x = -\frac{1}{50}$ and $\Delta y = \frac{1}{25}$. Since $z(4,3) = 5$ and

$$x_{1}^{2} + 3y_{1} = \frac{39601}{2500} + \frac{22800}{2500} = \frac{62401}{2500},$$

the exact change is

$$\Delta z = \frac{\sqrt{62401}}{50} - 5 \approx -0.003962.$$

For the differential, at $(4,3)$ we have $z_{x} = \frac{4}{5}$ and $z_{y} = \frac{3}{10}$. Therefore

$$dz = \frac{4}{5}\cdot\left(-\frac{1}{50}\right) + \frac{3}{10}\cdot\frac{1}{25} = -\frac{4}{250} + \frac{3}{250} = -\frac{1}{250} = -0.004.$$