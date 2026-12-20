---
id: "calc2-npc-lp-13-q60"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 60
question_label: "D15"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q60.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian D. Carilah luas permukaan dari permukaan yang ditunjukkan. Buatlah sketsa untuk setiap kasus.

15. Bagian dari permukaan kerucut $z^{2}=x^{2}+y^{2}$ yang dipotong dan berada di dalam silinder polar $r=2\sin\theta$.

## Hint

Take the upper nappe $z = \sqrt{x^{2}+y^{2}} = r$. Then $dS = \sqrt{2}\,dA$, and $r = 2\sin\theta$ is the circle $x^{2}+(y-1)^{2} = 1$ of area $\pi$.

## Solution

For the cone $z = r$,

$$z_{x} = \frac{x}{r}, \qquad z_{y} = \frac{y}{r}, \qquad z_{x}^{2}+z_{y}^{2} = 1, \qquad dS = \sqrt{2}\,dA.$$

The polar curve $r = 2\sin\theta$ is the circle of radius $1$ centred at $(0,1)$, whose area is $\pi$. Hence

$$S = \iint_{D}\sqrt{2}\,dA = \pi\sqrt{2}.$$

$$\boxed{\pi\sqrt{2}}$$
