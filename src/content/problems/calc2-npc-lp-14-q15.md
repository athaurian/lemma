---
id: "calc2-npc-lp-14-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 15
question_label: "B7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

$$\int_{0}^{3}\int_{-\sqrt{9-x^{2}}}^{\sqrt{9-x^{2}}}\int_{-\sqrt{2x^{2}+2y^{2}}}^{6+x^{2}+y^{2}} 15z\,dz\,dy\,dx$$

## Hint

The outer two bounds describe the right half of the disk $x^{2}+y^{2}\le 9$, and the inner bounds are $z=-\sqrt{2}\,r$ and $z=6+r^{2}$.

## Solution

Let $x=r\cos\theta$, $y=r\sin\theta$. The bounds $0\le x\le 3$, $-\sqrt{9-x^{2}}\le y\le\sqrt{9-x^{2}}$ describe the right half of the disk $r\le 3$, so $-\frac{\pi}{2}\le\theta\le\frac{\pi}{2}$, and

$$z\ \text{runs from}\ -\sqrt{2x^{2}+2y^{2}}=-\sqrt{2}\,r\ \text{to}\ 6+x^{2}+y^{2}=6+r^{2}.$$

The $z$-integral:

$$\int_{-\sqrt{2}r}^{6+r^{2}}15z\,dz = \frac{15}{2}\Big[(6+r^{2})^{2}-2r^{2}\Big].$$

Then

$$\frac{15}{2}\int_{-\pi/2}^{\pi/2}d\theta\int_{0}^{3}\big[(6+r^{2})^{2}-2r^{2}\big]r\,dr = \frac{15\pi}{2}\int_{0}^{3}\big(36r+10r^{3}+r^{5}\big)\,dr.$$

$$\int_{0}^{3}\big(36r+10r^{3}+r^{5}\big)\,dr = 162+\frac{810}{4}+\frac{729}{6} = 162+202.5+121.5 = 486,$$

so the value is

$$\frac{15\pi}{2}\cdot 486 = \boxed{3645\pi}$$
