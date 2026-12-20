---
id: "calc2-npc-lp-09-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The source prints the same angle twice for no. 11 (theta = pi/4 dan theta = pi/4). Both readings are kept verbatim."
has_illegible: false
---

## Problem

Diberikan persamaan polar $r = f(\theta)$. (Rose atau Lemniscate)

a. Tentukan kemiringan (gradien) garis singgung pada $\theta_a$ dan $\theta_b$

b. Tentukan garis-garis singgung di titik kutub

c. Buatlah sketsa grafiknya

d. Tentukan luas dari salah satu daunnya (kelopak)

$$r = 5\cos(2\theta), \qquad \theta = \frac{\pi}{4} \text{ dan } \theta = \frac{\pi}{4}$$

## Hint

Use the polar slope formula with $r' = -10\sin(2\theta)$. For the pole, solve $r = 0$. For the leaf, integrate $\frac{1}{2}r^2$ over one full petal.

## Solution

For a polar curve the slope of the tangent line is

$$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}, \qquad r' = \frac{dr}{d\theta}.$$

**(a) Slope at the given angles.** Here $r = 5\cos 2\theta$ and $r' = -10\sin 2\theta$.

At $\theta = \pi/4$: $r = 5\cos(\pi/2) = 0$ and $r' = -10\sin(\pi/2) = -10$, so

$$\frac{dy}{dx} = \frac{-10\cdot\frac{\sqrt{2}}{2} + 0}{-10\cdot\frac{\sqrt{2}}{2} - 0} = 1.$$

The sheet prints the same angle twice, so both requested values are $m = 1$.

**(b) Tangent lines at the pole.** The pole is reached when $r = 0$, that is $\cos 2\theta = 0$, so $\theta = \frac{\pi}{4} + \frac{k\pi}{2}$. As lines these are only $\theta = \pi/4$ and $\theta = 3\pi/4$, which are the two tangents at the pole.

**(c) Sketch.** A four-petaled rose: the tips are at distance $5$ on the coordinate axes ($\theta = 0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$), and the curve passes through the pole along the diagonals.

**(d) Leaf area.** One petal spans $-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}$:

$$A = \frac{1}{2}\int_{-\pi/4}^{\pi/4} 25\cos^2 2\theta \, d\theta = \frac{25}{2}\int_{-\pi/4}^{\pi/4} \frac{1+\cos 4\theta}{2} \, d\theta = \frac{25}{2}\cdot\frac{\pi}{4} = \boxed{\frac{25\pi}{8}}.$$

