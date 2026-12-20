---
id: "calc2-npc-lp-13-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 27
question_label: "B12"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{\pi/6}^{5\pi/6}\int_{1}^{2\sin\theta} r\,dr\,d\theta$$

## Hint

$r = 2\sin\theta$ is the circle of radius $1$ centred at $(0,1)$, and $r = 1$ is the unit circle. The limits on $\theta$ are where the two curves meet.

## Solution

The curves meet where $2\sin\theta = 1$, that is $\theta = \frac{\pi}{6}$ or $\theta = \frac{5\pi}{6}$. The region is the part of the disk $r \le 2\sin\theta$ outside the unit circle, and

$$\frac{1}{2}\int_{\pi/6}^{5\pi/6}\left(4\sin^{2}\theta - 1\right)d\theta.$$

Using $4\sin^{2}\theta = 2 - 2\cos 2\theta$,

$$\frac{1}{2}\int_{\pi/6}^{5\pi/6}\left(1 - 2\cos 2\theta\right)d\theta = \frac{1}{2}\left[\theta - \sin 2\theta\right]_{\pi/6}^{5\pi/6}.$$

At $\frac{5\pi}{6}$: $\frac{5\pi}{6} - \left(-\frac{\sqrt{3}}{2}\right)$. At $\frac{\pi}{6}$: $\frac{\pi}{6} - \frac{\sqrt{3}}{2}$. The difference is

$$\frac{2\pi}{3} + \sqrt{3},$$

so the area is

$$\frac{\pi}{3} + \frac{\sqrt{3}}{2}.$$

$$\boxed{\frac{\pi}{3} + \frac{\sqrt{3}}{2}}$$
