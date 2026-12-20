---
id: "calc2-npc-lp-14-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 13
question_label: "B5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

$$\iiint_{E} 9yz^{3}\,dV$$ dimana $E$ adalah daerah yang dibatasi oleh $x=-\sqrt{9y^{2}+9z^{2}}$ dan $x=\sqrt{y^{2}+z^{2}}$ di dalam silinder $y^{2}+z^{2}=1$

## Hint

Both surfaces are cones around the $x$-axis, so let $y=r\cos\theta$, $z=r\sin\theta$ and integrate $x$ from the cone $x=-3r$ to the cone $x=r$.

## Solution

The two bounding surfaces are cones around the $x$-axis:

$$x=-\sqrt{9y^{2}+9z^{2}}=-3r \quad\text{and}\quad x=\sqrt{y^{2}+z^{2}}=r,$$

with $r=\sqrt{y^{2}+z^{2}}\le 1$. Use $y=r\cos\theta$, $z=r\sin\theta$, $dV=r\,dx\,dr\,d\theta$:

$$\iiint 9yz^{3}\,dV = \int_{0}^{2\pi}\int_{0}^{1}\int_{-3r}^{r} 9\,(r\cos\theta)(r\sin\theta)^{3}\,r\,dx\,dr\,d\theta.$$

The $x$-integral contributes the width $r-(-3r)=4r$, so

$$= 36\int_{0}^{1}r^{6}\,dr\int_{0}^{2\pi}\cos\theta\sin^{3}\theta\,d\theta.$$

The angular integral is zero over a full period because the integrand is odd in $z$ and the region is symmetric under $z\mapsto -z$. Therefore

$$\boxed{0}$$
