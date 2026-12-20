---
id: "calc2-npc-lp-14-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 9
question_label: "B1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

$$\int_{0}^{\pi}\int_{0}^{2}\int_{0}^{4-r^{2}} r\,dz\,dr\,d\theta$$

## Hint

In cylindrical coordinates $dV=r\,dz\,dr\,d\theta$, so after the $z$-integration the integrand is $r(4-r^{2})$.

## Solution

The $z$-integral gives

$$\int_{0}^{4-r^{2}}r\,dz = r(4-r^{2}).$$

Then

$$\int_{0}^{2}r(4-r^{2})\,dr = \Big[2r^{2}-\frac{r^{4}}{4}\Big]_{0}^{2} = 8-4 = 4,$$

and

$$\int_{0}^{\pi}4\,d\theta = 4\pi.$$

$$\boxed{4\pi}$$
