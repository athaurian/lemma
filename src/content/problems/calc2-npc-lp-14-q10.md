---
id: "calc2-npc-lp-14-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 10
question_label: "B2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

$$\iiint z\sqrt{x^{2}+y^{2}}\,dV$$ di mana $E$ adalah daerah pejal yang dibatasi oleh tabung $x^{2}+y^{2}=4$, bidang $z=0$, dan bidang miring $z=x+y+5$.

## Hint

With $x=r\cos\theta$, $y=r\sin\theta$ we have $\sqrt{x^{2}+y^{2}}=r$ and $z$ runs from $0$ up to the plane $z=r(\cos\theta+\sin\theta)+5$ inside the cylinder $r\le 2$.

## Solution

Use cylindrical coordinates $x=r\cos\theta$ and $y=r\sin\theta$. The integrand becomes $z\sqrt{x^{2}+y^{2}}=zr$. With $dV=r\,dz\,dr\,d\theta$, the solid is

$$0\le\theta\le 2\pi,\qquad 0\le r\le 2,\qquad 0\le z\le r(\cos\theta+\sin\theta)+5.$$

The $z$-integral:

$$\int_{0}^{r(\cos\theta+\sin\theta)+5} zr\,dz = \frac{r}{2}\big(r(\cos\theta+\sin\theta)+5\big)^{2}.$$

Expand and integrate in $\theta$:

$$\int_{0}^{2\pi}\big(r(\cos\theta+\sin\theta)+5\big)^{2}d\theta = 25\cdot 2\pi + 10r\cdot 0 + r^{2}\cdot 2\pi = 50\pi+2\pi r^{2},$$

since $\int_{0}^{2\pi}(\cos\theta+\sin\theta)\,d\theta=0$ and $\int_{0}^{2\pi}(\cos\theta+\sin\theta)^{2}d\theta=2\pi$. Then

$$\frac{1}{2}\int_{0}^{2}r(50\pi+2\pi r^{2})\,dr = \pi\int_{0}^{2}(25r+r^{3})\,dr = \pi(50+4) = 54\pi.$$

$$\boxed{54\pi}$$
