---
id: "calc2-npc-lp-11-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Misalkan $z = f(x,y)$. Hitunglah $\Delta z$ dan $dz$ ketika $(x,y)$ berubah dari titik $(x_{0}, y_{0})$ ke titik $(x_{1}, y_{1})$ yang diberikan.

15. Diberikan $z = \sin(xy) + \cos(x + y)$. berubah dari titik $(0, \pi)$ ke titik $(\frac{1}{100}, \pi - \frac{1}{50})$

## Hint

At $(0,\pi)$ the values are $\sin(0) = 0$ and $\cos(\pi) = -1$. For $dz$, use $z_{x} = y\cos(xy) - \sin(x+y)$ and $z_{y} = x\cos(xy) - \sin(x+y)$.

## Solution

Here $(x_{0}, y_{0}) = (0, \pi)$ and $(x_{1}, y_{1}) = \left(\frac{1}{100}, \pi - \frac{1}{50}\right)$, so $\Delta x = \frac{1}{100}$ and $\Delta y = -\frac{1}{50}$. Since $z(0,\pi) = -1$,

$$\Delta z = \sin\left(\frac{\pi}{100} - \frac{1}{5000}\right) + \cos\left(\pi - \frac{1}{100}\right) + 1 = \sin\left(\frac{\pi}{100} - \frac{1}{5000}\right) - \cos\left(\frac{1}{100}\right) + 1 \approx 0.03126.$$

For the differential, $z_{x} = y\cos(xy) - \sin(x+y) = \pi$ and $z_{y} = x\cos(xy) - \sin(x+y) = 0$ at $(0,\pi)$. Therefore

$$dz = \pi\cdot\frac{1}{100} + 0\cdot\left(-\frac{1}{50}\right) = \frac{\pi}{100} \approx 0.031416.$$