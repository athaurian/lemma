---
id: "calc2-npc-lp-13-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 22
question_label: "B7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{-\pi/2}^{\pi/2}\int_{0}^{3\cos\theta} r\,dr\,d\theta$$

## Hint

$r = 3\cos\theta$ is the circle $x^{2}+y^{2} = 3x$, of radius $\frac{3}{2}$ centred at $\left(\frac{3}{2}, 0\right)$.

## Solution

For $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ the curve $r = 3\cos\theta$ traces the whole circle $x^{2}+y^{2} = 3x$ once. The integral is its area:

$$\frac{1}{2}\int_{-\pi/2}^{\pi/2} 9\cos^{2}\theta\,d\theta = \frac{9}{2}\int_{-\pi/2}^{\pi/2}\cos^{2}\theta\,d\theta = \frac{9}{2}\cdot\frac{\pi}{2} = \frac{9\pi}{4}.$$

This agrees with $\pi\left(\frac{3}{2}\right)^{2}$.

$$\boxed{\frac{9\pi}{4}}$$
