---
id: "calc2-npc-lp-13-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 31
question_label: "C1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{2}\int_{0}^{x^{2}} kx\,dy\,dx$$

## Hint

The inner limits describe $0 \le y \le x^{2}$, a parabolic lamina above $0 \le x \le 2$. The integrand is $\delta(x,y)$ itself in Cartesian coordinates.

## Solution

The lamina is

$$R = \left\{(x,y) : 0 \le x \le 2,\ 0 \le y \le x^{2}\right\},$$

the region between the $x$-axis and the parabola $y = x^{2}$ for $0 \le x \le 2$. The density is $\delta(x,y) = kx$.

Mass:

$$M = \int_{0}^{2}\int_{0}^{x^{2}} kx\,dy\,dx = \int_{0}^{2} kx\cdot x^{2}\,dx = k\left[\frac{x^{4}}{4}\right]_{0}^{2} = 4k.$$

First moments:

$$M_{y} = \int_{0}^{2}\int_{0}^{x^{2}} x\cdot kx\,dy\,dx = \int_{0}^{2} kx^{4}\,dx = \frac{32k}{5},$$

$$M_{x} = \int_{0}^{2}\int_{0}^{x^{2}} y\cdot kx\,dy\,dx = \int_{0}^{2} kx\cdot\frac{x^{4}}{2}\,dx = \frac{16k}{3}.$$

Center of mass:

$$\bar{x} = \frac{M_{y}}{M} = \frac{8}{5}, \qquad \bar{y} = \frac{M_{x}}{M} = \frac{4}{3}.$$

$$\boxed{M = 4k, \qquad (\bar{x},\bar{y}) = \left(\frac{8}{5}, \frac{4}{3}\right)}$$
