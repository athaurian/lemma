---
id: "calc2-npc-lp-13-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 18
question_label: "B3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{-\pi/4}^{\pi/4}\int_{0}^{2\cos(2\theta)} r\,dr\,d\theta$$

## Hint

This is one petal of $r = 2\cos 2\theta$, symmetric about the polar axis. The integrand becomes $2\cos^{2}(2\theta)$ after the inner integration.

## Solution

On $-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}$ the curve $r = 2\cos 2\theta$ is nonnegative and traces one petal. The area is

$$\frac{1}{2}\int_{-\pi/4}^{\pi/4} 4\cos^{2}(2\theta)\,d\theta = 2\int_{-\pi/4}^{\pi/4}\cos^{2}(2\theta)\,d\theta.$$

By symmetry, $\int_{-\pi/4}^{\pi/4}\cos^{2}(2\theta)\,d\theta = 2\int_{0}^{\pi/4}\cos^{2}(2\theta)\,d\theta = 2\cdot\frac{\pi}{8} = \frac{\pi}{4}$.

Therefore the area is $2\cdot\frac{\pi}{4} = \frac{\pi}{2}$.

$$\boxed{\frac{\pi}{2}}$$
