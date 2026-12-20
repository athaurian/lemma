---
id: "calc2-npc-lp-13-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 29
question_label: "B14"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi}\int_{0}^{\sqrt{\theta}} r\,dr\,d\theta$$

## Hint

The inner integral is $\frac{\theta}{2}$.

## Solution

The boundary $r = \sqrt{\theta}$ is a spiral-like curve, and the region is swept as $0 \le \theta \le \pi$. Since

$$\int_{0}^{\sqrt{\theta}} r\,dr = \frac{\theta}{2},$$

the area is

$$\frac{1}{2}\int_{0}^{\pi}\theta\,d\theta = \frac{1}{2}\cdot\frac{\pi^{2}}{2} = \frac{\pi^{2}}{4}.$$

$$\boxed{\frac{\pi^{2}}{4}}$$
