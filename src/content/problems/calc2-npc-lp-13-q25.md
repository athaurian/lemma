---
id: "calc2-npc-lp-13-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 25
question_label: "B10"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{2\pi}\int_{0}^{\theta^{2}/\pi} r\,dr\,d\theta$$

## Hint

The boundary is the Archimedean-type spiral $r = \theta^{2}/\pi$. The inner integral is $\frac{\theta^{4}}{2\pi^{2}}$.

## Solution

The curve $r = \theta^{2}/\pi$ starts at the origin and winds once around it as $\theta$ runs from $0$ to $2\pi$. The area is

$$\frac{1}{2}\int_{0}^{2\pi}\frac{\theta^{4}}{\pi^{2}}\,d\theta = \frac{1}{2\pi^{2}}\left[\frac{\theta^{5}}{5}\right]_{0}^{2\pi} = \frac{1}{2\pi^{2}}\cdot\frac{32\pi^{5}}{5} = \frac{16\pi^{3}}{5}.$$

$$\boxed{\frac{16\pi^{3}}{5}}$$
