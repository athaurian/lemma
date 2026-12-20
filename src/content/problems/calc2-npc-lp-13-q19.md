---
id: "calc2-npc-lp-13-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 19
question_label: "B4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi}\int_{0}^{1+\sin\theta} r\,dr\,d\theta$$

## Hint

The region is the interior of the cardioid $r = 1+\sin\theta$ for $0 \le \theta \le \pi$, the upper half of the polar plane. Expand $(1+\sin\theta)^{2}$.

## Solution

The curve $r = 1+\sin\theta$ is the cardioid with its cusp at the origin and its tip at $(0,2)$. On $0 \le \theta \le \pi$ it lies above the polar axis, so the integral gives the area enclosed there:

$$\frac{1}{2}\int_{0}^{\pi}\left(1+\sin\theta\right)^{2}d\theta = \frac{1}{2}\int_{0}^{\pi}\left(1 + 2\sin\theta + \sin^{2}\theta\right)d\theta.$$

Using $\int_{0}^{\pi}\sin\theta\,d\theta = 2$ and $\int_{0}^{\pi}\sin^{2}\theta\,d\theta = \frac{\pi}{2}$,

$$\frac{1}{2}\left(\pi + 4 + \frac{\pi}{2}\right) = \frac{3\pi}{4} + 2.$$

$$\boxed{2 + \frac{3\pi}{4}}$$
