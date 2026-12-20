---
id: "calc2-npc-lp-13-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 36
question_label: "C6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{-1}^{1}\int_{x^{2}}^{x+2} k\left(x^{2}+y^{2}\right)dy\,dx$$

## Hint

The lamina lies between the parabola $y = x^{2}$ and the line $y = x+2$, which meet at $x = -1$ and $x = 2$, cut off at $x = 1$. The integrand is the density itself.

## Solution

The lamina is $R = \left\{(x,y) : -1 \le x \le 1,\ x^{2} \le y \le x+2\right\}$, between the parabola and the line. The density is $\delta(x,y) = k\left(x^{2}+y^{2}\right)$.

Mass:

$$M = k\int_{-1}^{1}\left[x^{2}y + \frac{y^{3}}{3}\right]_{x^{2}}^{x+2}dx = \frac{788k}{105}.$$

First moments:

$$M_{y} = k\int_{-1}^{1}\int_{x^{2}}^{x+2} x\left(x^{2}+y^{2}\right)dy\,dx = \frac{16k}{5},$$

$$M_{x} = k\int_{-1}^{1}\int_{x^{2}}^{x+2} y\left(x^{2}+y^{2}\right)dy\,dx = \frac{4232k}{315}.$$

Center of mass:

$$\bar{x} = \frac{16/5}{788/105} = \frac{84}{197}, \qquad \bar{y} = \frac{4232/315}{788/105} = \frac{1058}{591}.$$

$$\boxed{M = \frac{788k}{105}, \qquad (\bar{x},\bar{y}) = \left(\frac{84}{197}, \frac{1058}{591}\right)}$$
