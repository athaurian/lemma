---
id: "calc2-npc-lp-13-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 39
question_label: "C9"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{\pi}\int_{0}^{2\sin\theta} kr^{2}\,dr\,d\theta$$

## Hint

In polar coordinates $dA = r\,dr\,d\theta$, so the integrand $kr^{2}$ equals $\delta\cdot r$ and the density is $\delta = kr$. The lamina is the disk $r \le 2\sin\theta$, that is $x^{2}+(y-1)^{2} \le 1$.

## Solution

The lamina is the disk enclosed by $r = 2\sin\theta$, of radius $1$ centred at $(0,1)$, and $\delta(r,\theta) = kr$.

Mass:

$$M = \int_{0}^{\pi}\int_{0}^{2\sin\theta} kr^{2}\,dr\,d\theta = \frac{8k}{3}\int_{0}^{\pi}\sin^{3}\theta\,d\theta = \frac{8k}{3}\cdot\frac{4}{3} = \frac{32k}{9}.$$

First moments:

$$M_{x} = \int_{0}^{\pi}\int_{0}^{2\sin\theta} (r\sin\theta)\,kr^{2}\,dr\,d\theta = 4k\int_{0}^{\pi}\sin^{5}\theta\,d\theta = 4k\cdot\frac{16}{15} = \frac{64k}{15},$$

$$M_{y} = \int_{0}^{\pi}\int_{0}^{2\sin\theta} (r\cos\theta)\,kr^{2}\,dr\,d\theta = 0,$$

since the disk and the density are symmetric in $x$.

Center of mass:

$$\bar{x} = 0, \qquad \bar{y} = \frac{64/15}{32/9} = \frac{6}{5}.$$

The centroid lies above the centre $(0,1)$ of the disk because the density grows with $r$.

$$\boxed{M = \frac{32k}{9}, \qquad (\bar{x},\bar{y}) = \left(0, \frac{6}{5}\right)}$$
