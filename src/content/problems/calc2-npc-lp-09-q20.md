---
id: "calc2-npc-lp-09-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan persamaan polar $r = f(\theta)$. (Rose atau Lemniscate)

a. Tentukan kemiringan (gradien) garis singgung pada $\theta_a$ dan $\theta_b$

b. Tentukan garis-garis singgung di titik kutub

c. Buatlah sketsa grafiknya

d. Tentukan luas dari salah satu daunnya (kelopak)

$$r = 4\sin\left(2\theta - \frac{\pi}{2}\right), \qquad \theta = \frac{\pi}{4} \text{ dan } \theta = \frac{3\pi}{4}$$

## Hint

Since $\sin\left(2\theta - \frac{\pi}{2}\right) = -\cos(2\theta)$, this is the four-petaled rose $r = -4\cos(2\theta)$ with $r' = 8\cos\left(2\theta - \frac{\pi}{2}\right)$. Both given angles are poles.

## Solution

For a polar curve the slope of the tangent line is

$$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}, \qquad r' = \frac{dr}{d\theta}.$$

**(a) Slope at the given angles.** Here $r = 4\sin\left(2\theta - \frac{\pi}{2}\right) = -4\cos 2\theta$ and $r' = 8\cos\left(2\theta - \frac{\pi}{2}\right) = 8\sin 2\theta$.

At $\theta = \frac{\pi}{4}$: $r = 0$ and $r' = 8\sin\frac{\pi}{2} = 8$, so

$$\frac{dy}{dx} = \frac{8\cdot\frac{\sqrt{2}}{2}}{8\cdot\frac{\sqrt{2}}{2}} = 1.$$

At $\theta = \frac{3\pi}{4}$: $r = 0$ and $r' = 8\sin\frac{3\pi}{2} = -8$, so

$$\frac{dy}{dx} = \frac{-8\cdot\frac{\sqrt{2}}{2}}{-8\cdot\left(-\frac{\sqrt{2}}{2}\right)} = -1.$$

**(b) Tangent lines at the pole.** $r = 0$ when $2\theta - \frac{\pi}{2} = k\pi$, that is $\theta = \frac{\pi}{4} + \frac{k\pi}{2}$. As lines: $\theta = \frac{\pi}{4}$ and $\theta = \frac{3\pi}{4}$.

**(c) Sketch.** A four-petaled rose with tips at distance $4$ on the coordinate axes (for example $r = -4$ at $\theta = 0$ gives the tip $(-4,0)$), passing through the pole along the diagonals.

**(d) Leaf area.** One petal spans $\frac{\pi}{4} \le \theta \le \frac{3\pi}{4}$:

$$A = \frac{1}{2}\int_{\pi/4}^{3\pi/4} 16\cos^2 2\theta \, d\theta = 8\cdot\frac{\pi}{4} = \boxed{2\pi}.$$

