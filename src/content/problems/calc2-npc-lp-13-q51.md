---
id: "calc2-npc-lp-13-q51"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 51
question_label: "D6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q51.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

6. Bagian dari permukaan pelana $z=xy$ yang berada di dalam silinder $x^{2}+y^{2}=1$.

## Hint

For $z = xy$ we get $z_{x} = y$ and $z_{y} = x$, so $dS = \sqrt{1+x^{2}+y^{2}}\,dA = \sqrt{1+r^{2}}\,r\,dr\,d\theta$.

## Solution

The projection is the unit disk $D$. Then

$$S = \int_{0}^{2\pi}\int_{0}^{1}\sqrt{1+r^{2}}\,r\,dr\,d\theta = 2\pi\left[\frac{\left(1+r^{2}\right)^{3/2}}{3}\right]_{0}^{1} = \frac{2\pi\left(2\sqrt{2}-1\right)}{3}.$$

$$\boxed{\frac{2\pi\left(2\sqrt{2}-1\right)}{3}}$$
