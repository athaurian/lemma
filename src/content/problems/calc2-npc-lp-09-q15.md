---
id: "calc2-npc-lp-09-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q15.py"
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

$$r^2 = 3\cos(6\theta), \qquad \theta = \frac{\pi}{3} \text{ dan } \theta = \frac{4\pi}{3}$$

## Hint

Differentiate $r^2 = 3\cos 6\theta$ implicitly. Both angles lie where $\cos 6\theta = 1$, so $r' = 0$ and only $r$ enters the slope.

## Solution

With $f(\theta) = 3\cos 6\theta$ and $f'(\theta) = -18\sin 6\theta$, the slope is

$$\frac{dy}{dx} = \frac{\frac{1}{2}f'\sin\theta + f\cos\theta}{\frac{1}{2}f'\cos\theta - f\sin\theta}.$$

**(a) Slope at the given angles.**

At $\theta = \pi/3$: $6\theta = 2\pi$, so $f = 3$ and $f' = 0$. Thus

$$m = \frac{3\cdot\frac{1}{2}}{-3\cdot\frac{\sqrt{3}}{2}} = -\frac{1}{\sqrt{3}} = -\frac{\sqrt{3}}{3}.$$

At $\theta = 4\pi/3$: $6\theta = 8\pi$, so again $f = 3$ and $f' = 0$, and

$$m = \frac{3\cdot\left(-\frac{1}{2}\right)}{-3\cdot\left(-\frac{\sqrt{3}}{2}\right)} = -\frac{1}{\sqrt{3}} = -\frac{\sqrt{3}}{3}.$$

**(b) Tangent lines at the pole.** $r = 0$ when $\cos 6\theta = 0$, that is $\theta = \frac{\pi}{12} + \frac{k\pi}{6}$. As lines: $\frac{\pi}{12}, \frac{\pi}{4}, \frac{5\pi}{12}, \frac{7\pi}{12}, \frac{3\pi}{4}, \frac{11\pi}{12}$.

**(c) Sketch.** A six-petaled rose with tips at distance $\sqrt{3}$ on the rays $\theta = \frac{k\pi}{3}$, $k = 0,\dots,5$.

**(d) Leaf area.** One petal spans $-\frac{\pi}{12} \le \theta \le \frac{\pi}{12}$:

$$A = \frac{1}{2}\int_{-\pi/12}^{\pi/12} 3\cos 6\theta \, d\theta = \int_{0}^{\pi/12} 3\cos 6\theta \, d\theta = \frac{3}{6}\Big[\sin 6\theta\Big]_{0}^{\pi/12} = \boxed{\frac{1}{2}}.$$

