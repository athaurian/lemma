---
id: "calc2-npc-lp-13-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 30
question_label: "B15"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi/2}\int_{0}^{\sin\theta+\cos\theta} r\,dr\,d\theta$$

## Hint

Expand $(\sin\theta+\cos\theta)^{2} = 1 + \sin 2\theta$.

## Solution

The boundary $r = \sin\theta+\cos\theta$ is the circle $x^{2}+y^{2} = x+y$, that is $\left(x-\frac{1}{2}\right)^{2} + \left(y-\frac{1}{2}\right)^{2} = \frac{1}{2}$, and the integral covers its first-quadrant arc:

$$\frac{1}{2}\int_{0}^{\pi/2}\left(\sin\theta+\cos\theta\right)^{2}d\theta = \frac{1}{2}\int_{0}^{\pi/2}\left(1+\sin 2\theta\right)d\theta.$$

$$= \frac{1}{2}\left[\theta - \frac{\cos 2\theta}{2}\right]_{0}^{\pi/2} = \frac{1}{2}\left(\frac{\pi}{2} + 1\right) = \frac{\pi}{4} + \frac{1}{2}.$$

$$\boxed{\frac{\pi}{4} + \frac{1}{2}}$$
