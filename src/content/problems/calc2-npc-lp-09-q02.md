---
id: "calc2-npc-lp-09-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan persamaan $r = f(\theta)$.

a. sketsakan kurva

b. tentukan luas daerah didalam loop besar / kecil (sesuai keterangan soal)

$$r = 3 - 5\cos\theta, \qquad \text{loop besar}$$

## Hint

The outer loop is traced where $r \ge 0$. The zeros of $r$ are at $\theta = \pm\arccos(3/5)$, so integrate $\frac{1}{2}r^2$ over the complement of that interval.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the polar axis. Writing $\alpha = \arccos(3/5) \approx 0.9273$ ($53.13^\circ$), we have $r = 0$ at $\theta = \pm\alpha$ and $r < 0$ for $-\alpha < \theta < \alpha$. The inner loop lies on the right, reaching $(-2,0)$ at $\theta = 0$ (there $r = -2$). The outer loop passes through $(0,\pm3)$ at $\theta = \pm\pi/2$ and $(-8,0)$ at $\theta = \pi$.

**(b) Area.** The outer loop is traced for $\alpha \le \theta \le 2\pi - \alpha$. By symmetry about the polar axis,

$$A = \frac{1}{2}\int_{\alpha}^{2\pi-\alpha} (3 - 5\cos\theta)^2 \, d\theta = \int_{\alpha}^{\pi} (3 - 5\cos\theta)^2 \, d\theta.$$

Expand:

$$(3 - 5\cos\theta)^2 = 9 - 30\cos\theta + 25\cos^2\theta = \frac{43}{2} - 30\cos\theta + \frac{25}{2}\cos 2\theta.$$

Integrating term by term,

$$A = \left[ \frac{43\theta}{2} - 30\sin\theta + \frac{25\sin 2\theta}{4} \right]_{\alpha}^{\pi}.$$

At $\theta = \pi$ the bracket is $\frac{43\pi}{2}$. At $\theta = \alpha$ we use $\cos\alpha = \frac{3}{5}$, $\sin\alpha = \frac{4}{5}$ and $\sin 2\alpha = \frac{24}{25}$:

$$\frac{43\alpha}{2} - 30\cdot\frac{4}{5} + \frac{25}{4}\cdot\frac{24}{25} = \frac{43\alpha}{2} - 24 + 6 = \frac{43\alpha}{2} - 18.$$

Therefore

$$A = \boxed{\frac{43\pi}{2} - \frac{43}{2}\arccos\frac{3}{5} + 18} \approx 65.607.$$

