---
id: "calc2-npc-lp-13-q46"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 46
question_label: "D1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q46.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

1. Bagian dari bidang $2x+2y+z=8$ yang berada di atas segitiga pada bidang $xy$ dengan titik sudut $(0,0)$, $(2,0)$, dan $(0,2)$.

## Hint

Write the plane as $z = 8-2x-2y$ and use $dS = \sqrt{1+z_{x}^{2}+z_{y}^{2}}\,dA$.

## Solution

The surface is $z = 8-2x-2y$ over the triangle $T$ with vertices $(0,0)$, $(2,0)$, $(0,2)$, that is $x \ge 0$, $y \ge 0$, $x+y \le 2$.

$$z_{x} = -2, \qquad z_{y} = -2, \qquad dS = \sqrt{1+4+4}\,dA = 3\,dA.$$

The area of $T$ is $\frac{1}{2}\cdot 2\cdot 2 = 2$, so

$$S = \iint_{T} 3\,dA = 3\cdot 2 = 6.$$

A sketch of the surface is the triangular patch of the plane above $T$, with intercepts $(4,0,0)$, $(0,4,0)$, $(0,0,8)$.

$$\boxed{6}$$
