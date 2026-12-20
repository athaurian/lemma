---
id: "calc2-npc-lp-13-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 33
question_label: "C3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{-2}^{2}\int_{0}^{4-x^{2}} ky\,dy\,dx$$

## Hint

The lamina is the parabolic segment $0 \le y \le 4-x^{2}$ between $x = -2$ and $x = 2$, symmetric about the $y$-axis. The density $ky$ is also symmetric in $x$.

## Solution

The lamina is $R = \left\{(x,y) : -2 \le x \le 2,\ 0 \le y \le 4-x^{2}\right\}$, bounded above by the downward parabola $y = 4-x^{2}$. The density is $\delta(x,y) = ky$.

Mass:

$$M = \int_{-2}^{2} k\left[\frac{y^{2}}{2}\right]_{0}^{4-x^{2}}dx = \frac{k}{2}\int_{-2}^{2}\left(4-x^{2}\right)^{2}dx.$$

The integrand is even, so this is

$$k\int_{0}^{2}\left(16 - 8x^{2} + x^{4}\right)dx = k\left[16x - \frac{8x^{3}}{3} + \frac{x^{5}}{5}\right]_{0}^{2} = k\left(32 - \frac{64}{3} + \frac{32}{5}\right) = \frac{256k}{15}.$$

Since the region and the density are symmetric in $x$, $M_{y} = 0$ and $\bar{x} = 0$.

$$M_{x} = \int_{-2}^{2} k\left[\frac{y^{3}}{3}\right]_{0}^{4-x^{2}}dx = \frac{k}{3}\int_{-2}^{2}\left(4-x^{2}\right)^{3}dx = \frac{2k}{3}\cdot\frac{2048}{35} = \frac{4096k}{105}.$$

Thus

$$\bar{y} = \frac{4096/105}{256/15} = \frac{16}{7}.$$

$$\boxed{M = \frac{256k}{15}, \qquad (\bar{x},\bar{y}) = \left(0, \frac{16}{7}\right)}$$
