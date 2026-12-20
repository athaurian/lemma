---
id: "calc2-npc-lp-13-q58"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 58
question_label: "D13"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q58.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

13. Bagian dari permukaan $z=\frac{2}{3}\left(x^{3/2}+y^{3/2}\right)$ yang berada tepat di atas persegi dengan batas $0 \le x \le 1$ dan $0 \le y \le 1$ pada bidang $xy$.

## Hint

$z_{x} = x^{1/2}$ and $z_{y} = y^{1/2}$, so $dS = \sqrt{1+x+y}\,dx\,dy$.

## Solution

$$z_{x} = x^{1/2}, \qquad z_{y} = y^{1/2}, \qquad dS = \sqrt{1+x+y}\,dx\,dy.$$

Over the unit square,

$$S = \int_{0}^{1}\int_{0}^{1}\sqrt{1+x+y}\,dx\,dy = \int_{0}^{1}\frac{2}{3}\left[\left(2+y\right)^{3/2} - \left(1+y\right)^{3/2}\right]dy.$$

$$= \frac{2}{3}\cdot\frac{2}{5}\left[\left(2+y\right)^{5/2} - \left(1+y\right)^{5/2}\right]_{0}^{1} = \frac{4}{15}\left(9\sqrt{3} - 8\sqrt{2} + 1\right).$$

$$\boxed{\frac{4}{15}\left(9\sqrt{3} - 8\sqrt{2} + 1\right)}$$
