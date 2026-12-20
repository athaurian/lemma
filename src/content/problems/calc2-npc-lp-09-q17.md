---
id: "calc2-npc-lp-09-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q17.py"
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

$$r^2 = 16\cos(2\theta), \qquad \theta = \frac{\pi}{12} \text{ dan } \theta = \frac{11\pi}{12}$$

## Hint

For $r^2 = a^2\cos(2\theta)$ the slope simplifies to $-\cot(3\theta)$. Then check where $r = 0$ for the pole and integrate over one lobe for the area.

## Solution

With $r^2 = 16\cos 2\theta$ differentiate implicitly:

$$2rr' = -32\sin 2\theta \implies r' = -\frac{16\sin 2\theta}{r}.$$

Substituting into the slope formula and multiplying numerator and denominator by $r$:

$$\frac{dy}{dx} = \frac{-16\sin 2\theta\sin\theta + 16\cos 2\theta\cos\theta}{-16\sin 2\theta\cos\theta - 16\cos 2\theta\sin\theta} = \frac{\cos(2\theta+\theta)}{-\sin(2\theta+\theta)} = -\cot(3\theta).$$

**(a) Slope at the given angles.**

$$\theta = \frac{\pi}{12}: \quad m = -\cot\frac{\pi}{4} = -1, \qquad \theta = \frac{11\pi}{12}: \quad m = -\cot\frac{11\pi}{4} = -\cot\frac{3\pi}{4} = 1.$$

**(b) Tangent lines at the pole.** $r = 0$ when $\cos 2\theta = 0$, that is $\theta = \frac{\pi}{4} + \frac{k\pi}{2}$. As lines: $\theta = \frac{\pi}{4}$ and $\theta = \frac{3\pi}{4}$.

**(c) Sketch.** A two-petaled lemniscate along the polar axis, with tips at $(\pm 4, 0)$, crossing the pole along the lines in (b).

**(d) Leaf area.** One petal spans $-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}$:

$$A = \frac{1}{2}\int_{-\pi/4}^{\pi/4} 16\cos 2\theta \, d\theta = 8\int_{-\pi/4}^{\pi/4} \cos 2\theta \, d\theta = 8\left[\frac{\sin 2\theta}{2}\right]_{-\pi/4}^{\pi/4} = \boxed{8}.$$

