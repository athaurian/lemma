---
id: "calc2-npc-lp-13-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 20
question_label: "B5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{\pi/4}^{\pi/2}\int_{\cos\theta}^{\sin\theta} r\,dr\,d\theta$$

## Hint

The region lies between the circle $r = \cos\theta$ and the circle $r = \sin\theta$ for $\frac{\pi}{4} \le \theta \le \frac{\pi}{2}$.

## Solution

For $\frac{\pi}{4} \le \theta \le \frac{\pi}{2}$ we have $\sin\theta \ge \cos\theta$, so the region is the lens between the two circles. The area is

$$\frac{1}{2}\int_{\pi/4}^{\pi/2}\left(\sin^{2}\theta - \cos^{2}\theta\right)d\theta = -\frac{1}{2}\int_{\pi/4}^{\pi/2}\cos(2\theta)\,d\theta.$$

$$= -\frac{1}{2}\left[\frac{\sin 2\theta}{2}\right]_{\pi/4}^{\pi/2} = -\frac{1}{4}\left(0 - 1\right) = \frac{1}{4}.$$

$$\boxed{\frac{1}{4}}$$
