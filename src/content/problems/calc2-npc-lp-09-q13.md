---
id: "calc2-npc-lp-09-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q13.py"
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

$$r = 4\sin(3\theta), \qquad \theta = \frac{\pi}{4} \text{ dan } \theta = \frac{\pi}{2}$$

## Hint

Use $r' = 12\cos(3\theta)$ in the polar slope formula. For the pole solve $3\theta = k\pi$, and integrate over one petal of width $\pi/3$.

## Solution

For a polar curve the slope of the tangent line is

$$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}, \qquad r' = \frac{dr}{d\theta}.$$

**(a) Slope at the given angles.** Here $r = 4\sin 3\theta$ and $r' = 12\cos 3\theta$.

At $\theta = \pi/4$: $r = 4\sin\frac{3\pi}{4} = 2\sqrt{2}$ and $r' = 12\cos\frac{3\pi}{4} = -6\sqrt{2}$, so

$$\frac{dy}{dx} = \frac{(-6\sqrt{2})\frac{\sqrt{2}}{2} + (2\sqrt{2})\frac{\sqrt{2}}{2}}{(-6\sqrt{2})\frac{\sqrt{2}}{2} - (2\sqrt{2})\frac{\sqrt{2}}{2}} = \frac{-6+2}{-6-2} = \frac{1}{2}.$$

At $\theta = \pi/2$: $r = 4\sin\frac{3\pi}{2} = -4$ and $r' = 0$, hence

$$\frac{dy}{dx} = \frac{0 + (-4)\cdot 0}{0 - (-4)\cdot 1} = 0,$$

a horizontal tangent at the point $(0,-4)$, that is the line $y = -4$.

**(b) Tangent lines at the pole.** $r = 0$ when $3\theta = k\pi$, so $\theta = 0, \frac{\pi}{3}, \frac{2\pi}{3}$ (mod $\pi$). These three lines are the tangents at the pole.

**(c) Sketch.** A three-petaled rose, symmetric about the $y$-axis, with tips at polar coordinates $\left(4,\frac{\pi}{6}\right)$, $\left(-4,\frac{\pi}{2}\right) = (0,4)$ and $\left(4,\frac{5\pi}{6}\right)$.

**(d) Leaf area.** One petal spans $0 \le \theta \le \frac{\pi}{3}$:

$$A = \frac{1}{2}\int_{0}^{\pi/3} 16\sin^2 3\theta \, d\theta = 8\cdot\frac{\pi}{6} = \boxed{\frac{4\pi}{3}}.$$

