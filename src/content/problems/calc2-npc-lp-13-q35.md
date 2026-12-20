---
id: "calc2-npc-lp-13-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 35
question_label: "C5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{1}\int_{x}^{2-x^{2}} k(1+x+y)\,dy\,dx$$

## Hint

The lamina lies between the line $y = x$ and the parabola $y = 2-x^{2}$ for $0 \le x \le 1$, where they meet at $(1,1)$.

## Solution

The lamina is $R = \left\{(x,y) : 0 \le x \le 1,\ x \le y \le 2-x^{2}\right\}$. The line and the parabola meet at $x = 1$, since $2-1^{2} = 1$. The density is $\delta(x,y) = k(1+x+y)$.

Mass:

$$M = k\int_{0}^{1}\left[(1+x)y + \frac{y^{2}}{2}\right]_{x}^{2-x^{2}}dx = k\int_{0}^{1}\left(4 + x - \frac{9x^{2}}{2} - x^{3} + \frac{x^{4}}{2}\right)dx = \frac{57k}{20}.$$

First moments:

$$M_{y} = \int_{0}^{1}\int_{x}^{2-x^{2}} x\,k(1+x+y)\,dy\,dx = \frac{131k}{120},$$

$$M_{x} = \int_{0}^{1}\int_{x}^{2-x^{2}} y\,k(1+x+y)\,dy\,dx = \frac{559k}{168}.$$

Center of mass:

$$\bar{x} = \frac{131/120}{57/20} = \frac{131}{342}, \qquad \bar{y} = \frac{559/168}{57/20} = \frac{2795}{2394}.$$

$$\boxed{M = \frac{57k}{20}, \qquad (\bar{x},\bar{y}) = \left(\frac{131}{342}, \frac{2795}{2394}\right)}$$
