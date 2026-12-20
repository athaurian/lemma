---
id: "calc2-npc-lp-13-q59"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 59
question_label: "D14"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q59.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

14. Bagian dari bidang $3x+4y+6z=24$ yang dibatasi oleh kurva parabola $y=x^{2}$ dan $y=2-x^{2}$ di bidang $xy$.

## Hint

$z = 4 - \frac{x}{2} - \frac{2y}{3}$, so $dS = \sqrt{1+\frac{1}{4}+\frac{4}{9}}\,dA = \frac{\sqrt{61}}{6}\,dA$. The two parabolas meet at $x = \pm 1$.

## Solution

$$z = 4 - \frac{x}{2} - \frac{2y}{3}, \qquad z_{x} = -\frac{1}{2}, \qquad z_{y} = -\frac{2}{3}, \qquad dS = \frac{\sqrt{61}}{6}\,dA.$$

The parabolas meet where $x^{2} = 2-x^{2}$, that is $x = \pm 1$. The area of the projection is

$$\int_{-1}^{1}\left(2-2x^{2}\right)dx = \left[2x - \frac{2x^{3}}{3}\right]_{-1}^{1} = \frac{8}{3}.$$

Therefore

$$S = \frac{\sqrt{61}}{6}\cdot\frac{8}{3} = \frac{4\sqrt{61}}{9}.$$

$$\boxed{\frac{4\sqrt{61}}{9}}$$
