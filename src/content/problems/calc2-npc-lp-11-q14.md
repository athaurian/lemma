---
id: "calc2-npc-lp-11-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

14. Diberikan $z = e^{x^{2}-y}$. berubah dari titik $(1, 1)$ ke titik $(1 + \frac{1}{50}, 1 + \frac{1}{20})$

## Hint

$z(1,1) = e^{0} = 1$, and $z_{x} = 2xe^{x^{2}-y}$ while $z_{y} = -e^{x^{2}-y}$.

## Solution

Here $(x_{0}, y_{0}) = (1, 1)$ and $(x_{1}, y_{1}) = \left(\frac{51}{50}, \frac{21}{20}\right)$, so $\Delta x = \frac{1}{50}$ and $\Delta y = \frac{1}{20}$. Since $z(1,1) = 1$ and

$$x_{1}^{2} - y_{1} = \frac{2601}{2500} - \frac{2625}{2500} = -\frac{24}{2500} = -\frac{6}{625},$$

the exact change is

$$\Delta z = e^{-6/625} - 1 \approx -0.009554.$$

For the differential, $z_{x} = 2xe^{x^{2}-y} = 2$ and $z_{y} = -e^{x^{2}-y} = -1$ at $(1,1)$. Therefore

$$dz = 2\cdot\frac{1}{50} - 1\cdot\frac{1}{20} = \frac{1}{25} - \frac{1}{20} = -\frac{1}{100}.$$