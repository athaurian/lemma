---
id: "calc2-npc-lp-13-q48"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 48
question_label: "D3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q48.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

3. Bagian dari permukaan kerucut $z=\sqrt{x^{2}+y^{2}}$ yang terletak di dalam silinder $x^{2}+y^{2}=4$.

## Hint

For $z = \sqrt{x^{2}+y^{2}}$ you get $z_{x}^{2}+z_{y}^{2} = 1$, so $dS = \sqrt{2}\,dA$.

## Solution

The projection is the disk $D$ of radius $2$. With $z = \sqrt{x^{2}+y^{2}}$,

$$z_{x} = \frac{x}{\sqrt{x^{2}+y^{2}}}, \qquad z_{y} = \frac{y}{\sqrt{x^{2}+y^{2}}}, \qquad z_{x}^{2}+z_{y}^{2} = 1,$$

so $dS = \sqrt{2}\,dA$. Hence

$$S = \iint_{D}\sqrt{2}\,dA = \sqrt{2}\cdot 4\pi = 4\pi\sqrt{2}.$$

$$\boxed{4\pi\sqrt{2}}$$
