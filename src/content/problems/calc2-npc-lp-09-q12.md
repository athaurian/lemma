---
id: "calc2-npc-lp-09-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 1)"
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

$$r = 3\sin(2\theta), \qquad \theta = \frac{\pi}{4} \text{ dan } \theta = \frac{\pi}{2}$$

## Hint

Apply the polar slope formula with $r' = 6\cos(2\theta)$. A zero denominator with a nonzero numerator means a vertical tangent.

## Solution

For a polar curve the slope of the tangent line is

$$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}, \qquad r' = \frac{dr}{d\theta}.$$

**(a) Slope at the given angles.** Here $r = 3\sin 2\theta$ and $r' = 6\cos 2\theta$.

At $\theta = \pi/4$: $r = 3$ and $r' = 0$, so

$$\frac{dy}{dx} = \frac{0 + 3\cdot\frac{\sqrt{2}}{2}}{0 - 3\cdot\frac{\sqrt{2}}{2}} = -1.$$

At $\theta = \pi/2$: $r = 0$ and $r' = -6$. The numerator is $r'\sin\theta + r\cos\theta = -6$, while the denominator $r'\cos\theta - r\sin\theta = 0$. The tangent is vertical, namely the line $x = 0$ (the ray $\theta = \pi/2$).

**(b) Tangent lines at the pole.** $r = 0$ when $2\theta = k\pi$, that is $\theta = k\pi/2$. The distinct lines are $\theta = 0$ (the $x$-axis) and $\theta = \pi/2$ (the $y$-axis).

**(c) Sketch.** A four-petaled rose with tips at distance $3$ on the diagonals $\theta = \frac{\pi}{4} + \frac{k\pi}{2}$. Each petal leaves the pole tangent to one of the coordinate axes, which matches part (b).

**(d) Leaf area.** One petal spans $0 \le \theta \le \frac{\pi}{2}$:

$$A = \frac{1}{2}\int_{0}^{\pi/2} 9\sin^2 2\theta \, d\theta = \frac{9}{2}\cdot\frac{\pi}{4} = \boxed{\frac{9\pi}{8}}.$$

