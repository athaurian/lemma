---
id: "calc2-npc-lp-11-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

11. Diberikan $z = \frac{x+y}{x-y}$. berubah dari titik $(3, 2)$ ke titik $(3 - \frac{1}{20}, 2 + \frac{1}{50})$

## Hint

Compute $\Delta z$ exactly from the two function values, and $dz$ from $z_{x}\Delta x + z_{y}\Delta y$ at the starting point.

## Solution

Here $(x_{0}, y_{0}) = (3, 2)$ and $(x_{1}, y_{1}) = \left(\frac{59}{20}, \frac{101}{50}\right)$, so $\Delta x = -\frac{1}{20}$ and $\Delta y = \frac{1}{50}$. Since $z(3,2) = 5$ and

$$z\left(\frac{59}{20}, \frac{101}{50}\right) = \frac{\frac{497}{100}}{\frac{93}{100}} = \frac{497}{93},$$

the exact change is

$$\Delta z = \frac{497}{93} - 5 = \frac{32}{93} \approx 0.3441.$$

For the differential,

$$z_{x} = -\frac{2y}{(x-y)^{2}}, \qquad z_{y} = \frac{2x}{(x-y)^{2}},$$

so at $(3,2)$ we have $z_{x} = -4$ and $z_{y} = 6$. Therefore

$$dz = -4\left(-\frac{1}{20}\right) + 6\left(\frac{1}{50}\right) = \frac{1}{5} + \frac{3}{25} = \frac{8}{25} = 0.32.$$