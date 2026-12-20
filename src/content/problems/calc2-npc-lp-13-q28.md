---
id: "calc2-npc-lp-13-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 28
question_label: "B13"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B. Diberikan sebuah integral lipat dua dalam koordinat polar. Sketsalah daerah yang luasnya dinyatakan oleh integral lipat dua tersebut dan evaluasilah integralnya untuk menemukan luas daerah tersebut.

$$\int_{0}^{\pi/4}\int_{0}^{\theta\cos\theta} r\,dr\,d\theta$$

## Hint

After the inner integration you need $\frac{1}{2}\int\theta^{2}\cos^{2}\theta\,d\theta$. Write $\cos^{2}\theta = \frac{1+\cos 2\theta}{2}$ and integrate $\theta^{2}\cos 2\theta$ by parts.

## Solution

The boundary $r = \theta\cos\theta$ is a small loop near the origin, and the region is swept for $0 \le \theta \le \frac{\pi}{4}$:

$$\frac{1}{4}\int_{0}^{\pi/4}\theta^{2}\left(1+\cos 2\theta\right)d\theta = \frac{1}{4}\int_{0}^{\pi/4}\theta^{2}\,d\theta + \frac{1}{4}\int_{0}^{\pi/4}\theta^{2}\cos 2\theta\,d\theta.$$

The first term is $\frac{1}{4}\cdot\frac{\pi^{3}}{192} = \frac{\pi^{3}}{768}$.

For the second, by parts,

$$\int\theta^{2}\cos 2\theta\,d\theta = \frac{\theta^{2}\sin 2\theta}{2} + \frac{\theta\cos 2\theta}{2} - \frac{\sin 2\theta}{4}.$$

At $\theta = \frac{\pi}{4}$ this equals $\frac{\pi^{2}}{32} - \frac{1}{4}$, and it vanishes at $0$. Therefore

$$\frac{\pi^{3}}{768} + \frac{1}{4}\left(\frac{\pi^{2}}{32} - \frac{1}{4}\right) = \frac{\pi^{3}}{768} + \frac{\pi^{2}}{128} - \frac{1}{16}.$$

$$\boxed{\frac{\pi^{3}}{768} + \frac{\pi^{2}}{128} - \frac{1}{16}}$$
