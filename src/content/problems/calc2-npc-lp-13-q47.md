---
id: "calc2-npc-lp-13-q47"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 47
question_label: "D2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q47.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

2. Bagian dari paraboloida $z=9-x^{2}-y^{2}$ yang berada tepat di atas bidang $xy$.

## Hint

The surface meets the $xy$-plane on the circle $x^{2}+y^{2}=9$. Use polar coordinates with $dS = \sqrt{1+4r^{2}}\,r\,dr\,d\theta$.

## Solution

Above the $xy$-plane we need $z \ge 0$, that is $x^{2}+y^{2} \le 9$. The disk $D$ of radius $3$ is the projection, and

$$z_{x} = -2x, \qquad z_{y} = -2y, \qquad dS = \sqrt{1+4x^{2}+4y^{2}}\,dA = \sqrt{1+4r^{2}}\,r\,dr\,d\theta.$$

Then

$$S = \int_{0}^{2\pi}\int_{0}^{3}\sqrt{1+4r^{2}}\,r\,dr\,d\theta = 2\pi\left[\frac{\left(1+4r^{2}\right)^{3/2}}{12}\right]_{0}^{3} = \frac{\pi}{6}\left(37\sqrt{37}-1\right).$$

$$\boxed{\frac{\pi\left(37\sqrt{37}-1\right)}{6}}$$
