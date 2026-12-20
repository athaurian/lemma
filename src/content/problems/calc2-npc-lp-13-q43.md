---
id: "calc2-npc-lp-13-q43"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 43
question_label: "C13"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q43.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{\pi}\int_{0}^{1-\sin\theta} kr^{3}\,dr\,d\theta$$

## Hint

$\delta\cdot r = kr^{3}$, so $\delta = kr^{2}$. The boundary $r = 1-\sin\theta$ is a cardioid symmetric about the $y$-axis, so $\bar{x} = 0$.

## Solution

The lamina is $R = \left\{(r,\theta) : 0 \le \theta \le \pi,\ 0 \le r \le 1-\sin\theta\right\}$ with density $\delta(r,\theta) = kr^{2}$. It is symmetric about the $y$-axis, so $M_{y} = 0$ and $\bar{x} = 0$.

Mass:

$$M = \frac{k}{4}\int_{0}^{\pi}\left(1-\sin\theta\right)^{4}d\theta = \frac{k}{4}\left(\frac{35\pi}{8} - \frac{40}{3}\right) = \frac{5k\left(21\pi-64\right)}{96}.$$

Moment about the $x$-axis:

$$M_{x} = \frac{k}{5}\int_{0}^{\pi}\sin\theta\left(1-\sin\theta\right)^{5}d\theta = \frac{k\left(992-315\pi\right)}{240}.$$

Center of mass:

$$\bar{y} = \frac{(992-315\pi)/240}{5(21\pi-64)/96} = \frac{2\left(992-315\pi\right)}{25\left(21\pi-64\right)}.$$

$$\boxed{M = \frac{5k\left(21\pi-64\right)}{96}, \qquad (\bar{x},\bar{y}) = \left(0, \frac{2\left(992-315\pi\right)}{25\left(21\pi-64\right)}\right)}$$
