---
id: "calc2-npc-lp-13-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 34
question_label: "C4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed integral ends with dx dy. It is read as dy dx over the parabolic lamina 0 <= x <= 3, 0 <= y <= 9 - x^2, since the inner limit depends on x."
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{3}\int_{0}^{9-x^{2}} kx^{2}\,dx\,dy$$

## Hint

As printed, the inner differential is $dx$, but the inner upper limit $9-x^{2}$ depends on $x$, so the inner integration must be in $y$. Read it as $\int_{0}^{3}\int_{0}^{9-x^{2}} kx^{2}\,dy\,dx$.

## Solution

The lamina is

$$R = \left\{(x,y) : 0 \le x \le 3,\ 0 \le y \le 9-x^{2}\right\},$$

the region under the parabola $y = 9-x^{2}$ in the first quadrant. The density is $\delta(x,y) = kx^{2}$.

Mass:

$$M = \int_{0}^{3} kx^{2}\left(9-x^{2}\right)dx = k\left[3x^{3} - \frac{x^{5}}{5}\right]_{0}^{3} = k\left(81 - \frac{243}{5}\right) = \frac{162k}{5}.$$

First moments:

$$M_{y} = \int_{0}^{3} kx^{3}\left(9-x^{2}\right)dx = k\left[\frac{9x^{4}}{4} - \frac{x^{6}}{6}\right]_{0}^{3} = \frac{243k}{4},$$

$$M_{x} = \int_{0}^{3} kx^{2}\cdot\frac{\left(9-x^{2}\right)^{2}}{2}\,dx = \frac{k}{2}\int_{0}^{3}\left(81x^{2} - 18x^{4} + x^{6}\right)dx = \frac{2916k}{35}.$$

Center of mass:

$$\bar{x} = \frac{243/4}{162/5} = \frac{15}{8}, \qquad \bar{y} = \frac{2916/35}{162/5} = \frac{18}{7}.$$

$$\boxed{M = \frac{162k}{5}, \qquad (\bar{x},\bar{y}) = \left(\frac{15}{8}, \frac{18}{7}\right)}$$
