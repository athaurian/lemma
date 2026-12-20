---
id: "calc2-npc-lp-14-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 12
question_label: "B4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

$$\iiint_{E} e^{-x^{2}-z^{2}}\,dV$$ dimana $E$ adalah daerah yang dibatasi oleh dua silinder: $x^{2}+z^{2}=4$ dan $x^{2}+z^{2}=9$ dengan $1\le y\le 5$ dan $z\le 0$

## Hint

The cylinders are circular in the $xz$-plane, so use $x=r\cos\theta$ and $z=r\sin\theta$ with $2\le r\le 3$. Since $z\le 0$, $\theta$ runs over the lower half.

## Solution

Use cylindrical coordinates around the $y$-axis: $x=r\cos\theta$, $z=r\sin\theta$, $dV=r\,dr\,d\theta\,dy$. Then $x^{2}+z^{2}=r^{2}$ and

$$2\le r\le 3,\qquad \pi\le\theta\le 2\pi\ (\text{since } z\le 0),\qquad 1\le y\le 5.$$

The integrand depends only on $r$:

$$\int_{1}^{5}dy\int_{\pi}^{2\pi}d\theta\int_{2}^{3}e^{-r^{2}}r\,dr = 4\cdot\pi\cdot\Big[-\frac{e^{-r^{2}}}{2}\Big]_{2}^{3} = \boxed{2\pi\big(e^{-4}-e^{-9}\big)}$$
