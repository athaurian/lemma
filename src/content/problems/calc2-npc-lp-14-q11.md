---
id: "calc2-npc-lp-14-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 11
question_label: "B3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

$$\iiint(x^{2}+y^{2})\,dV$$ dengan $E$ dibatasi oleh tabung $x^{2}+y^{2}\le 4$, $z=0$, dan $z=4-x^{2}-y^{2}$

## Hint

The integrand and both curved surfaces depend only on $r=\sqrt{x^{2}+y^{2}}$, so the whole solid has $0\le r\le 2$ and $0\le z\le 4-r^{2}$.

## Solution

In cylindrical coordinates, $x^{2}+y^{2}=r^{2}$ and $dV=r\,dz\,dr\,d\theta$, with

$$0\le\theta\le 2\pi,\qquad 0\le r\le 2,\qquad 0\le z\le 4-r^{2}.$$

$$\int_{0}^{2\pi}\int_{0}^{2}\int_{0}^{4-r^{2}} r^{3}\,dz\,dr\,d\theta = 2\pi\int_{0}^{2}r^{3}(4-r^{2})\,dr.$$

$$\int_{0}^{2}(4r^{3}-r^{5})\,dr = 16-\frac{32}{3} = \frac{16}{3},$$

so the value is

$$2\pi\cdot\frac{16}{3} = \boxed{\frac{32\pi}{3}}$$
