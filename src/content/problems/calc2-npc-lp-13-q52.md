---
id: "calc2-npc-lp-13-q52"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 52
question_label: "D7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q52.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

7. Bagian dari silinder $y^{2}+z^{2}=9$ yang terletak tepat di atas persegi panjang pada bidang $xy$ dengan titik sudut $(0,0)$, $(4,0)$, $(4,2)$, dan $(0,2)$ di oktan pertama.

## Hint

In the first octant take $z = \sqrt{9-y^{2}}$. Then $dS = \frac{3}{\sqrt{9-y^{2}}}\,dy\,dx$.

## Solution

The rectangle is $0 \le x \le 4$, $0 \le y \le 2$. On the cylinder,

$$z = \sqrt{9-y^{2}}, \qquad z_{x} = 0, \qquad z_{y} = -\frac{y}{\sqrt{9-y^{2}}},$$

so

$$dS = \sqrt{1+\frac{y^{2}}{9-y^{2}}}\,dA = \frac{3}{\sqrt{9-y^{2}}}\,dA.$$

Then

$$S = \int_{0}^{4}\int_{0}^{2}\frac{3}{\sqrt{9-y^{2}}}\,dy\,dx = 4\cdot 3\left[\arcsin\left(\frac{y}{3}\right)\right]_{0}^{2} = 12\arcsin\left(\frac{2}{3}\right).$$

$$\boxed{12\arcsin\left(\frac{2}{3}\right)}$$
