---
id: "calc2-npc-lp-13-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 32
question_label: "C2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{1}\int_{y^{2}}^{1} k(x+y)\,dx\,dy$$

## Hint

The region is $0 \le y \le 1$, $y^{2} \le x \le 1$, to the right of the parabola $x = y^{2}$. Integrate in $x$ first.

## Solution

The lamina is $R = \left\{(x,y) : 0 \le y \le 1,\ y^{2} \le x \le 1\right\}$, the curved region between $x = y^{2}$ and $x = 1$. The density is $\delta(x,y) = k(x+y)$.

Mass:

$$M = k\int_{0}^{1}\left[\frac{x^{2}}{2} + xy\right]_{y^{2}}^{1}dy = k\int_{0}^{1}\left(\frac{1}{2} + y - \frac{y^{4}}{2} - y^{3}\right)dy = 13\frac{k}{20}.$$

First moments:

$$M_{y} = k\int_{0}^{1}\int_{y^{2}}^{1} x(x+y)\,dx\,dy = \frac{19k}{42},$$

$$M_{x} = k\int_{0}^{1}\int_{y^{2}}^{1} y(x+y)\,dx\,dy = \frac{3k}{10}.$$

Center of mass:

$$\bar{x} = \frac{19/42}{13/20} = \frac{190}{273}, \qquad \bar{y} = \frac{3/10}{13/20} = \frac{6}{13}.$$

$$\boxed{M = \frac{13k}{20}, \qquad (\bar{x},\bar{y}) = \left(\frac{190}{273}, \frac{6}{13}\right)}$$
