---
id: "calc2-npc-lp-13-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 26
question_label: "B11"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi/2}\int_{1-\cos\theta}^{1+\cos\theta} r\,dr\,d\theta$$

## Hint

The region lies between the two polar curves $r = 1-\cos\theta$ and $r = 1+\cos\theta$ in the first quadrant. Expand the difference of squares.

## Solution

For $0 \le \theta \le \frac{\pi}{2}$ both curves are positive and $1+\cos\theta \ge 1-\cos\theta$. The area is

$$\frac{1}{2}\int_{0}^{\pi/2}\left[\left(1+\cos\theta\right)^{2} - \left(1-\cos\theta\right)^{2}\right]d\theta = \frac{1}{2}\int_{0}^{\pi/2} 4\cos\theta\,d\theta = 2\left[\sin\theta\right]_{0}^{\pi/2} = 2.$$

$$\boxed{2}$$
