---
id: "calc2-npc-lp-13-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 37
question_label: "C7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian C. Diberikan sebuah integral berulang baik dalam koordinat kartesius (persegi) maupun koordinat polar. Integral lipat dua tersebut merepresentasikan massa dari suatu lamina $R$. Sketsalah lamina $R$ dan tentukan fungsi rapat massanya (densitas) $\delta$. Kemudian carilah massa dan pusat massanya.

$$\int_{0}^{\pi/4}\int_{0}^{\sin x} k\cos x\,dy\,dx$$

## Hint

The lamina is $0 \le x \le \frac{\pi}{4}$, $0 \le y \le \sin x$, under one arch of the sine curve. The density is $k\cos x$.

## Solution

The lamina is $R = \left\{(x,y) : 0 \le x \le \frac{\pi}{4},\ 0 \le y \le \sin x\right\}$ and $\delta(x,y) = k\cos x$.

Mass:

$$M = \int_{0}^{\pi/4} k\cos x\sin x\,dx = \frac{k}{2}\left[\sin^{2}x\right]_{0}^{\pi/4} = \frac{k}{4}.$$

First moments:

$$M_{y} = \int_{0}^{\pi/4}\int_{0}^{\sin x} x\,k\cos x\,dy\,dx = k\int_{0}^{\pi/4} x\sin x\cos x\,dx = \frac{k}{8},$$

$$M_{x} = \int_{0}^{\pi/4}\int_{0}^{\sin x} y\,k\cos x\,dy\,dx = \frac{k}{2}\int_{0}^{\pi/4}\cos x\sin^{2}x\,dx = \frac{\sqrt{2}\,k}{24}.$$

Center of mass:

$$\bar{x} = \frac{1/8}{1/4} = \frac{1}{2}, \qquad \bar{y} = \frac{\sqrt{2}/24}{1/4} = \frac{\sqrt{2}}{6}.$$

$$\boxed{M = \frac{k}{4}, \qquad (\bar{x},\bar{y}) = \left(\frac{1}{2}, \frac{\sqrt{2}}{6}\right)}$$
