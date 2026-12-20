---
id: "calc2-npc-lp-09-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The two angles printed for no. 14 (pi/4, 2*pi/3) do not lie on the lemniscate r^2 = 4 cos(4 theta): r^2 is negative there, so the requested tangents do not exist."
  - "The printed revisi with theta = pi/12 and theta = pi is solved in the same entry."
has_illegible: false
---

## Problem

Diberikan persamaan polar $r = f(\theta)$. (Rose atau Lemniscate)

a. Tentukan kemiringan (gradien) garis singgung pada $\theta_a$ dan $\theta_b$

b. Tentukan garis-garis singgung di titik kutub

c. Buatlah sketsa grafiknya

d. Tentukan luas dari salah satu daunnya (kelopak)

$$r^2 = 4\cos(4\theta), \qquad \theta = \frac{\pi}{4} \text{ dan } \theta = \frac{2\pi}{3}$$

revisi (opsional apabila mau mengerjakan ulang soal ini bagi yang sudah mengerjakan soal aslinya): $r^2 = 4\cos(4\theta)$, $\theta = \frac{\pi}{12}$ dan $\theta = \pi$

## Hint

For $r^2 = f(\theta)$ differentiate implicitly, $2rr' = f'(\theta)$. At the printed angles check first that $r^2 \ge 0$. The revisi uses angles where the curve exists.

## Solution

Write $f(\theta) = 4\cos 4\theta$, so $f'(\theta) = -16\sin 4\theta$ and $r' = \frac{f'(\theta)}{2r}$. Multiplying the numerator and denominator of the slope formula by $r$ removes $r$ itself:

$$\frac{dy}{dx} = \frac{\frac{1}{2}f'\sin\theta + f\cos\theta}{\frac{1}{2}f'\cos\theta - f\sin\theta}.$$

**(a) Slope at the given angles.** For $\theta = \pi/4$: $f = 4\cos\pi = -4$, so $r^2 = -4$ has no real solution. For $\theta = 2\pi/3$: $f = 4\cos\frac{8\pi}{3} = 4\cos\frac{2\pi}{3} = -2$, again no real $r$. Hence no tangent line exists at either printed angle, and the slopes are undefined.

For the revisi, at $\theta = \frac{\pi}{12}$ we have $f = 4\cos\frac{\pi}{3} = 2$, $f' = -16\sin\frac{\pi}{3} = -8\sqrt{3}$, and $\sin\theta = \frac{\sqrt{6}-\sqrt{2}}{4}$, $\cos\theta = \frac{\sqrt{6}+\sqrt{2}}{4}$. The numerator is
$$-\sqrt{3}(\sqrt{6}-\sqrt{2}) + \frac{\sqrt{6}+\sqrt{2}}{2} = \frac{-5\sqrt{2}+3\sqrt{6}}{2},$$
and the denominator is
$$-\sqrt{3}(\sqrt{6}+\sqrt{2}) - \frac{\sqrt{6}-\sqrt{2}}{2} = \frac{-5\sqrt{2}-3\sqrt{6}}{2}.$$
Therefore $m = \frac{5\sqrt{2}-3\sqrt{6}}{5\sqrt{2}+3\sqrt{6}} = \boxed{15\sqrt{3}-26} \approx -0.0192$.

At $\theta = \pi$ we have $f = 4\cos 4\pi = 4$ and $f' = 0$, so $r^2 = 4$ and $r = 2$. The point is $(-2,0)$, the numerator is $f\cos\pi = -4$ and the denominator is $-f\sin\pi = 0$. The tangent is vertical: $x = -2$.

**(b) Tangent lines at the pole.** $r = 0$ when $\cos 4\theta = 0$, that is $\theta = \frac{\pi}{8} + \frac{k\pi}{4}$. As lines these are $\theta = \frac{\pi}{8}, \frac{3\pi}{8}, \frac{5\pi}{8}, \frac{7\pi}{8}$.

**(c) Sketch.** A four-petaled lemniscate: petals along the coordinate axes with tips at distance $2$, and the curve passes through the pole along the lines listed in (b).

**(d) Leaf area.** One petal spans $-\frac{\pi}{8} \le \theta \le \frac{\pi}{8}$:

$$A = \frac{1}{2}\int_{-\pi/8}^{\pi/8} 4\cos 4\theta \, d\theta = \frac{1}{2}\cdot 2\int_{0}^{\pi/8} 4\cos 4\theta \, d\theta = \Big[\sin 4\theta\Big]_{0}^{\pi/8} = \boxed{1}.$$

