---
id: "calc2-npc-lp-13-q55"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 55
question_label: "D10"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q55.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

10. Bagian dari permukaan bola $x^{2}+y^{2}+z^{2}=25$ yang berada di antara bidang sejajar $z=3$ dan $z=4$.

## Hint

This is a zone of a sphere of radius $5$. You can also project onto the $xy$-plane: $z = 3$ and $z = 4$ correspond to $r = 4$ and $r = 3$.

## Solution

The part is the spherical zone between the planes $z = 3$ and $z = 4$. Its area is $2\pi R h$ with $R = 5$ and $h = 4-3 = 1$:

$$S = 2\pi\cdot 5\cdot 1 = 10\pi.$$

By projection, $dS = \frac{5}{\sqrt{25-r^{2}}}\,r\,dr\,d\theta$ on the disk $3 \le r \le 4$, which gives

$$S = 2\pi\int_{3}^{4}\frac{5r}{\sqrt{25-r^{2}}}\,dr = 2\pi\left[-5\sqrt{25-r^{2}}\right]_{3}^{4} = 10\pi.$$

$$\boxed{10\pi}$$
