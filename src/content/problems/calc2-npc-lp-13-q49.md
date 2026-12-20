---
id: "calc2-npc-lp-13-q49"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 49
question_label: "D4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q49.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

4. Bagian dari bola $x^{2}+y^{2}+z^{2}=16$ yang terletak di dalam batas silinder $x^{2}+y^{2}=4$.

## Hint

The sphere has an upper cap $z = \sqrt{16-r^{2}}$ and a lower cap $z = -\sqrt{16-r^{2}}$, both over the disk $r \le 2$. For either cap, $dS = \frac{4}{\sqrt{16-r^{2}}}\,r\,dr\,d\theta$.

## Solution

The part of the sphere inside the cylinder consists of two symmetric caps over the disk $D$ of radius $2$. For $z = \sqrt{16-x^{2}-y^{2}}$,

$$z_{x} = -\frac{x}{z}, \qquad z_{y} = -\frac{y}{z}, \qquad \sqrt{1+z_{x}^{2}+z_{y}^{2}} = \frac{4}{\sqrt{16-r^{2}}}.$$

One cap has area

$$\int_{0}^{2\pi}\int_{0}^{2}\frac{4r}{\sqrt{16-r^{2}}}\,dr\,d\theta = 2\pi\left[-4\sqrt{16-r^{2}}\right]_{0}^{2} = 2\pi\left(16-8\sqrt{3}\right) = 16\pi\left(2-\sqrt{3}\right).$$

Both caps together:

$$S = 32\pi\left(2-\sqrt{3}\right).$$

$$\boxed{32\pi\left(2-\sqrt{3}\right)}$$
