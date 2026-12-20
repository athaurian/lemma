---
id: "calc2-npc-lp-13-q54"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 54
question_label: "D9"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q54.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

9. Bagian dari silinder $x^{2}+z^{2}=16$ yang dibatasi oleh bidang $y=0$, $y=3$, $x=0$, dan $x=2$ di oktan pertama.

## Hint

In the first octant $z = \sqrt{16-x^{2}}$ and $dS = \frac{4}{\sqrt{16-x^{2}}}\,dx\,dy$.

## Solution

The region is $0 \le x \le 2$, $0 \le y \le 3$ with $z = \sqrt{16-x^{2}}$ taken positive. Then

$$z_{x} = -\frac{x}{\sqrt{16-x^{2}}}, \qquad z_{y} = 0, \qquad dS = \frac{4}{\sqrt{16-x^{2}}}\,dx\,dy.$$

Hence

$$S = \int_{0}^{3}\int_{0}^{2}\frac{4}{\sqrt{16-x^{2}}}\,dx\,dy = 3\cdot 4\left[\arcsin\left(\frac{x}{4}\right)\right]_{0}^{2} = 12\cdot\frac{\pi}{6} = 2\pi.$$

$$\boxed{2\pi}$$
