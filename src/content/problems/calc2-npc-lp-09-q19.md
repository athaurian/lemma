---
id: "calc2-npc-lp-09-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q19.py"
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

$$r^2 = 9\sin(2\theta), \qquad \theta = \frac{\pi}{12} \text{ dan } \theta = \frac{\pi}{4}$$

## Hint

For $r^2 = a^2\sin(2\theta)$ the slope simplifies to $\tan(3\theta)$. The lemniscate exists only where $\sin 2\theta \ge 0$.

## Solution

With $r^2 = 9\sin 2\theta$ differentiate implicitly:

$$2rr' = 18\cos 2\theta \implies r' = \frac{9\cos 2\theta}{r}.$$

Multiplying numerator and denominator of the slope formula by $r$:

$$\frac{dy}{dx} = \frac{9\cos 2\theta\sin\theta + 9\sin 2\theta\cos\theta}{9\cos 2\theta\cos\theta - 9\sin 2\theta\sin\theta} = \frac{\sin(2\theta+\theta)}{\cos(2\theta+\theta)} = \tan(3\theta).$$

**(a) Slope at the given angles.**

$$\theta = \frac{\pi}{12}: \quad m = \tan\frac{\pi}{4} = 1, \qquad \theta = \frac{\pi}{4}: \quad m = \tan\frac{3\pi}{4} = -1.$$

**(b) Tangent lines at the pole.** $r = 0$ when $\sin 2\theta = 0$, that is $\theta = 0$ or $\theta = \frac{\pi}{2}$ (mod $\pi$). The tangents at the pole are the $x$-axis and the $y$-axis.

**(c) Sketch.** A two-petaled lemniscate with its axis along the line $\theta = \frac{\pi}{4}$, tips at $(3, \frac{\pi}{4})$ and $(-3, \frac{\pi}{4}) = (3, \frac{5\pi}{4})$, crossing the pole along the axes.

**(d) Leaf area.** One petal spans $0 \le \theta \le \frac{\pi}{2}$:

$$A = \frac{1}{2}\int_{0}^{\pi/2} 9\sin 2\theta \, d\theta = \frac{9}{2}\left[-\frac{\cos 2\theta}{2}\right]_{0}^{\pi/2} = \frac{9}{2}\cdot 1 = \boxed{\frac{9}{2}}.$$

