---
id: "calc2-npc-lp-13-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 17
question_label: "B2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi/2}\int_{0}^{\sin(2\theta)} r\,dr\,d\theta$$

## Hint

This is one petal of the four-petal rose $r = \sin 2\theta$. Use $\frac{1}{2}\int \sin^{2}(2\theta)\,d\theta$.

## Solution

On $0 \le \theta \le \frac{\pi}{2}$ the curve $r = \sin 2\theta$ is nonnegative and closes one petal, so the integral is the area of that petal:

$$\frac{1}{2}\int_{0}^{\pi/2}\sin^{2}(2\theta)\,d\theta.$$

With $u = 2\theta$, or the identity $\sin^{2}(2\theta) = \frac{1-\cos 4\theta}{2}$,

$$\frac{1}{2}\int_{0}^{\pi/2}\frac{1-\cos 4\theta}{2}\,d\theta = \frac{1}{4}\left[\theta - \frac{\sin 4\theta}{4}\right]_{0}^{\pi/2} = \frac{1}{4}\cdot\frac{\pi}{2} = \frac{\pi}{8}.$$

$$\boxed{\frac{\pi}{8}}$$
