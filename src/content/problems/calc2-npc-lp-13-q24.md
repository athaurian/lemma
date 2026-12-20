---
id: "calc2-npc-lp-13-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 24
question_label: "B9"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi/3}\int_{0}^{\sec\theta} r\,dr\,d\theta$$

## Hint

$r = \sec\theta$ is the vertical line $x = 1$. The region is a triangle, so the polar integral must equal its ordinary area.

## Solution

Since $r\cos\theta = x$ and $r = \sec\theta$ means $r\cos\theta = 1$, the upper boundary is the line $x = 1$. With $0 \le \theta \le \frac{\pi}{3}$ and $0 \le r \le \sec\theta$ the region is the triangle with vertices $(0,0)$, $(1,0)$, and $(1,\sqrt{3})$.

Evaluating,

$$\frac{1}{2}\int_{0}^{\pi/3}\sec^{2}\theta\,d\theta = \frac{1}{2}\left[\tan\theta\right]_{0}^{\pi/3} = \frac{\sqrt{3}}{2}.$$

The triangle has area $\frac{1}{2}\cdot 1\cdot\sqrt{3} = \frac{\sqrt{3}}{2}$, as expected.

$$\boxed{\frac{\sqrt{3}}{2}}$$
