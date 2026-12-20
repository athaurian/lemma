---
id: "calc2-npc-lp-13-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 16
question_label: "B1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{2\pi}\int_{0}^{1-\cos\theta} r\,dr\,d\theta$$

## Hint

The region is bounded by the cardioid $r = 1-\cos\theta$. Use $\frac{1}{2}\int r^{2}\,d\theta$ and the identity $\cos^{2}\theta = \frac{1+\cos 2\theta}{2}$.

## Solution

The curve $r = 1-\cos\theta$ is a cardioid traced once for $0 \le \theta \le 2\pi$, so the region is its interior. The area is

$$\frac{1}{2}\int_{0}^{2\pi}\left(1-\cos\theta\right)^{2}d\theta = \frac{1}{2}\int_{0}^{2\pi}\left(1 - 2\cos\theta + \cos^{2}\theta\right)d\theta.$$

Over a full period $\int\cos\theta\,d\theta = 0$ and $\int\cos^{2}\theta\,d\theta = \pi$, while $\int 1\,d\theta = 2\pi$. Hence

$$\frac{1}{2}\left(2\pi + \pi\right) = \frac{3\pi}{2}.$$

$$\boxed{\frac{3\pi}{2}}$$
