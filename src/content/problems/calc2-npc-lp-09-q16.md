---
id: "calc2-npc-lp-09-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q16.py"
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

$$r = 5\cos\left(2\theta - \frac{\pi}{4}\right), \qquad \theta = \frac{\pi}{8} \text{ dan } \theta = \frac{\pi}{3}$$

## Hint

Use the polar slope formula with $r' = -10\sin\left(2\theta - \frac{\pi}{4}\right)$. The exact trigonometric values at $\frac{\pi}{8}$ and $\frac{5\pi}{12}$ are $\frac{\sqrt{6}\mp\sqrt{2}}{4}$.

## Solution

For a polar curve the slope of the tangent line is

$$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}, \qquad r' = \frac{dr}{d\theta}.$$

**(a) Slope at the given angles.** Here $r = 5\cos\left(2\theta - \frac{\pi}{4}\right)$ and $r' = -10\sin\left(2\theta - \frac{\pi}{4}\right)$.

At $\theta = \frac{\pi}{8}$: $2\theta - \frac{\pi}{4} = 0$, so $r = 5$ and $r' = 0$:

$$\frac{dy}{dx} = \frac{5\cos\frac{\pi}{8}}{-5\sin\frac{\pi}{8}} = -\cot\frac{\pi}{8} = -(1+\sqrt{2}).$$

At $\theta = \frac{\pi}{3}$: $2\theta - \frac{\pi}{4} = \frac{5\pi}{12}$, so $r = 5\cos\frac{5\pi}{12}$ and $r' = -10\sin\frac{5\pi}{12}$. With $\cos\theta = \frac{1}{2}$, $\sin\theta = \frac{\sqrt{3}}{2}$,

$$\frac{dy}{dx} = \frac{-10\sin\frac{5\pi}{12}\cdot\frac{\sqrt{3}}{2} + 5\cos\frac{5\pi}{12}\cdot\frac{1}{2}}{-10\sin\frac{5\pi}{12}\cdot\frac{1}{2} - 5\cos\frac{5\pi}{12}\cdot\frac{\sqrt{3}}{2}} = \frac{7\sqrt{2}+\sqrt{6}}{5\sqrt{2}+\sqrt{6}} = \frac{16}{11} - \frac{\sqrt{3}}{11} \approx 1.2971.$$

**(b) Tangent lines at the pole.** $r = 0$ when $2\theta - \frac{\pi}{4} = \frac{\pi}{2} + k\pi$, that is $\theta = \frac{3\pi}{8} + \frac{k\pi}{2}$. As lines these are $\theta = \frac{3\pi}{8}$ and $\theta = \frac{7\pi}{8}$.

**(c) Sketch.** A four-petaled rose with tips at distance $5$ on the rays $\theta = \frac{\pi}{8} + \frac{k\pi}{2}$.

**(d) Leaf area.** One petal spans $-\frac{\pi}{8} \le \theta \le \frac{3\pi}{8}$:

$$A = \frac{1}{2}\int_{-\pi/8}^{3\pi/8} 25\cos^2\left(2\theta - \frac{\pi}{4}\right) d\theta = \frac{25}{2}\cdot\frac{\pi}{4} = \boxed{\frac{25\pi}{8}}.$$

