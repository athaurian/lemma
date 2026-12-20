---
id: "calc2-npc-lp-13-q45"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 45
question_label: "C15"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q45.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{\pi/2}\int_{0}^{\sin(2\theta)} kr^{2}\,dr\,d\theta$$

## Hint

$\delta\cdot r = kr^{2}$, so $\delta = kr$. The boundary $r = \sin 2\theta$ is one petal of a four-petal rose, and the petal is symmetric about the line $\theta = \frac{\pi}{4}$, so $\bar{x} = \bar{y}$.

## Solution

The lamina is $R = \left\{(r,\theta) : 0 \le \theta \le \frac{\pi}{2},\ 0 \le r \le \sin 2\theta\right\}$ with density $\delta(r,\theta) = kr$. The petal is symmetric under exchanging $x$ and $y$, hence $M_{x} = M_{y}$ and $\bar{x} = \bar{y}$.

Mass:

$$M = \frac{k}{3}\int_{0}^{\pi/2}\sin^{3}(2\theta)\,d\theta = \frac{k}{3}\cdot\frac{2}{3} = \frac{2k}{9}.$$

First moments:

$$M_{y} = \frac{k}{4}\int_{0}^{\pi/2}\cos\theta\sin^{4}(2\theta)\,d\theta = \frac{32k}{315},$$

$$M_{x} = \frac{k}{4}\int_{0}^{\pi/2}\sin\theta\sin^{4}(2\theta)\,d\theta = \frac{32k}{315}.$$

Center of mass:

$$\bar{x} = \bar{y} = \frac{32/315}{2/9} = \frac{16}{35}.$$

$$\boxed{M = \frac{2k}{9}, \qquad (\bar{x},\bar{y}) = \left(\frac{16}{35}, \frac{16}{35}\right)}$$
