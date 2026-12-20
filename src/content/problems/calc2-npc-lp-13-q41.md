---
id: "calc2-npc-lp-13-q41"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 41
question_label: "C11"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q41.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{2\pi}\int_{1}^{3} kr^{2}\cos^{2}\theta\,dr\,d\theta$$

## Hint

$\delta\cdot r = kr^{2}\cos^{2}\theta$, so $\delta = kr\cos^{2}\theta$. The lamina is the annulus $1 \le r \le 3$.

## Solution

The lamina is the annulus $R = \left\{(r,\theta) : 0 \le \theta \le 2\pi,\ 1 \le r \le 3\right\}$ with density $\delta(r,\theta) = kr\cos^{2}\theta$.

Mass:

$$M = k\int_{0}^{2\pi}\cos^{2}\theta\,d\theta\int_{1}^{3} r^{2}\,dr = k\cdot\pi\cdot\frac{26}{3} = \frac{26\pi k}{3}.$$

First moments:

$$M_{y} = k\int_{0}^{2\pi}\cos^{3}\theta\,d\theta\int_{1}^{3} r^{3}\,dr = 0,$$

$$M_{x} = k\int_{0}^{2\pi}\sin\theta\cos^{2}\theta\,d\theta\int_{1}^{3} r^{3}\,dr = 0,$$

because both trigonometric integrals vanish over a full period. Hence

$$\bar{x} = 0, \qquad \bar{y} = 0.$$

$$\boxed{M = \frac{26\pi k}{3}, \qquad (\bar{x},\bar{y}) = (0,0)}$$
