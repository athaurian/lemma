---
id: "calc2-npc-lp-14-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 16
question_label: "B8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B. Hitung nilai integral lipat tiga berikut dengan menggunakan koordinat silindris.

Gunakan triple integral untuk menentukan volume dari daerah yang dibatasi $x=z+3$ dan $x=-z-6$ serta di dalam silinder $y^{2}+z^{2}=4$

## Hint

For a fixed point $(y,z)$ of the disk $y^{2}+z^{2}\le 4$, $x$ runs between the two planes, whose separation is $2z+9$.

## Solution

The two planes are $x=z+3$ and $x=-z-6$, and

$$(z+3)-(-z-6) = 2z+9 \ge 0 \quad\text{for } z\in[-2,2].$$

So the volume is

$$V = \iint_{y^{2}+z^{2}\le 4}(2z+9)\,dA = \iint 2z\,dA + 9\iint dA.$$

The first integral is zero by symmetry, since $z$ is odd over the disk, and the second is $9$ times the area $4\pi$:

$$V = 9\cdot 4\pi = \boxed{36\pi}$$
