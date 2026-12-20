---
id: "calc2-npc-lp-13-q53"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 53
question_label: "D8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q53.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

8. Bagian dari permukaan paraboloida $z=x^{2}+y^{2}$ yang dipotong dan dibatasi oleh bidang $z=4$.

## Hint

The plane $z = 4$ meets the paraboloid on $x^{2}+y^{2} = 4$, so the projection is the disk of radius $2$. Use $dS = \sqrt{1+4r^{2}}\,r\,dr\,d\theta$.

## Solution

The surface is $z = x^{2}+y^{2}$ over the disk $D$ of radius $2$. Then

$$z_{x} = 2x, \qquad z_{y} = 2y, \qquad dS = \sqrt{1+4r^{2}}\,r\,dr\,d\theta,$$

and

$$S = 2\pi\int_{0}^{2}\sqrt{1+4r^{2}}\,r\,dr = 2\pi\left[\frac{\left(1+4r^{2}\right)^{3/2}}{12}\right]_{0}^{2} = \frac{\pi}{6}\left(17\sqrt{17}-1\right).$$

$$\boxed{\frac{\pi\left(17\sqrt{17}-1\right)}{6}}$$
