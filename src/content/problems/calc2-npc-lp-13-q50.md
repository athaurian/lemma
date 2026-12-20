---
id: "calc2-npc-lp-13-q50"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 50
question_label: "D5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q50.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

5. Bagian dari bidang $x+2y+3z=6$ yang terpotong dan terletak di dalam silinder $x^{2}+y^{2}=9$.

## Hint

Solve for $z = \frac{6-x-2y}{3}$ and compute $z_{x}$ and $z_{y}$.

## Solution

The surface is $z = 2 - \frac{x}{3} - \frac{2y}{3}$ over the disk $D$ of radius $3$. Then

$$z_{x} = -\frac{1}{3}, \qquad z_{y} = -\frac{2}{3}, \qquad dS = \sqrt{1+\frac{1}{9}+\frac{4}{9}}\,dA = \frac{\sqrt{14}}{3}\,dA.$$

Since the disk has area $9\pi$,

$$S = \iint_{D}\frac{\sqrt{14}}{3}\,dA = \frac{\sqrt{14}}{3}\cdot 9\pi = 3\pi\sqrt{14}.$$

$$\boxed{3\pi\sqrt{14}}$$
