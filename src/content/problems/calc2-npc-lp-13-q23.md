---
id: "calc2-npc-lp-13-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 23
question_label: "B8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{2\pi}\int_{1}^{2+\sin\theta} r\,dr\,d\theta$$

## Hint

The region is between the unit circle $r = 1$ and the limaçon $r = 2+\sin\theta$. Since $2+\sin\theta \ge 1$, the integral is the area inside the limaçon minus $\pi$.

## Solution

The integrand is the difference of the squares,

$$\frac{1}{2}\int_{0}^{2\pi}\left[\left(2+\sin\theta\right)^{2} - 1\right]d\theta = \frac{1}{2}\int_{0}^{2\pi}\left(3 + 4\sin\theta + \sin^{2}\theta\right)d\theta.$$

Using $\int_{0}^{2\pi}\sin\theta\,d\theta = 0$, $\int_{0}^{2\pi}\sin^{2}\theta\,d\theta = \pi$ and $\int_{0}^{2\pi}3\,d\theta = 6\pi$:

$$\frac{1}{2}\left(6\pi + \pi\right) = \frac{7\pi}{2}.$$

$$\boxed{\frac{7\pi}{2}}$$
