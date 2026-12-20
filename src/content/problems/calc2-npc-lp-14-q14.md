---
id: "calc2-npc-lp-14-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 14
question_label: "B6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

$$\iiint_{E} x+2\,dV$$ dimana $E$ adalah daerah yang dibatasi oleh $x=18-4y^{2}-4z^{2}$ dan $x=2$ dengan $z\ge 0$

## Hint

The paraboloid meets the plane $x=2$ where $y^{2}+z^{2}=4$. The condition $z\ge 0$ keeps the upper half of that disk.

## Solution

Set $r^{2}=y^{2}+z^{2}$. The surfaces $x=18-4r^{2}$ and $x=2$ meet when $18-4r^{2}=2$, that is $r=2$. With $z\ge 0$ the region is

$$0\le\theta\le\pi,\qquad 0\le r\le 2,\qquad 2\le x\le 18-4r^{2},$$

and $dV=r\,dx\,dr\,d\theta$. The $x$-integral:

$$\int_{2}^{18-4r^{2}}(x+2)\,dx = \Big[\frac{x^{2}}{2}+2x\Big]_{2}^{18-4r^{2}} = \frac{(18-4r^{2})^{2}}{2}+2(18-4r^{2})-6 = 192-80r^{2}+8r^{4}.$$

Then

$$\int_{0}^{\pi}\int_{0}^{2}(192-80r^{2}+8r^{4})\,r\,dr\,d\theta = \pi\Big[96r^{2}-20r^{4}+\frac{8r^{6}}{6}\Big]_{0}^{2} = \pi\Big(384-320+\frac{256}{3}\Big) = \boxed{\frac{448\pi}{3}}$$
