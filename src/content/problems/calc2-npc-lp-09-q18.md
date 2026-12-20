---
id: "calc2-npc-lp-09-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q18.py"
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

$$r = 3\cos(3\theta), \qquad \theta = \frac{\pi}{6} \text{ dan } \theta = \frac{\pi}{2}$$

## Hint

Use $r' = -9\sin(3\theta)$ in the polar slope formula. At $\theta = \frac{\pi}{2}$ the point is the pole, so examine the denominator.

## Solution

For a polar curve the slope of the tangent line is

$$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}, \qquad r' = \frac{dr}{d\theta}.$$

**(a) Slope at the given angles.** Here $r = 3\cos 3\theta$ and $r' = -9\sin 3\theta$.

At $\theta = \frac{\pi}{6}$: $r = 3\cos\frac{\pi}{2} = 0$ and $r' = -9\sin\frac{\pi}{2} = -9$, so

$$\frac{dy}{dx} = \frac{-9\cdot\frac{1}{2} + 0}{-9\cdot\frac{\sqrt{3}}{2} - 0} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}.$$

At $\theta = \frac{\pi}{2}$: $r = 3\cos\frac{3\pi}{2} = 0$ and $r' = -9\sin\frac{3\pi}{2} = 9$. The numerator is $9\cdot 1 + 0 = 9$ and the denominator is $9\cdot 0 - 0 = 0$, so the tangent is vertical: the line $x = 0$ (the ray $\theta = \frac{\pi}{2}$).

**(b) Tangent lines at the pole.** $r = 0$ when $3\theta = \frac{\pi}{2} + k\pi$, that is $\theta = \frac{\pi}{6} + \frac{k\pi}{3}$. As lines: $\frac{\pi}{6}, \frac{\pi}{2}, \frac{5\pi}{6}$.

**(c) Sketch.** A three-petaled rose symmetric about the polar axis, with tips at distance $3$ on $\theta = 0, \frac{2\pi}{3}, \frac{4\pi}{3}$.

**(d) Leaf area.** One petal spans $-\frac{\pi}{6} \le \theta \le \frac{\pi}{6}$:

$$A = \frac{1}{2}\int_{-\pi/6}^{\pi/6} 9\cos^2 3\theta \, d\theta = \frac{9}{2}\cdot\frac{\pi}{6} = \boxed{\frac{3\pi}{4}}.$$

