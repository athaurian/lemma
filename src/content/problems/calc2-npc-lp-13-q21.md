---
id: "calc2-npc-lp-13-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 21
question_label: "B6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi}\int_{0}^{e^{-\theta}} r\,dr\,d\theta$$

## Hint

The boundary is the logarithmic spiral $r = e^{-\theta}$. The inner integral gives $\frac{1}{2}e^{-2\theta}$.

## Solution

The curve $r = e^{-\theta}$ starts at $r = 1$ when $\theta = 0$ and spirals inward, reaching $r = e^{-\pi}$ at $\theta = \pi$. The region is the sector swept by the spiral, and

$$\frac{1}{2}\int_{0}^{\pi}e^{-2\theta}\,d\theta = \frac{1}{2}\left[-\frac{e^{-2\theta}}{2}\right]_{0}^{\pi} = \frac{1}{4}\left(1 - e^{-2\pi}\right).$$

$$\boxed{\frac{1 - e^{-2\pi}}{4}}$$
