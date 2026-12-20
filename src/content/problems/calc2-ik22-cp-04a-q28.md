---
id: "calc2-ik22-cp-04a-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q28.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04A - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan persamaan kerucut yang memenuhi parameter-parameter berikut ini.

Elips, verteks $(5, 0)$, memotong pada $(2, 3)$

## Hint

The vertex fixes $a$. Substitute the point into $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$ to solve for $b^{2}$.

## Solution

The vertex $(5, 0)$ lies on the $x$-axis, so the center is the origin, the major axis is horizontal and $a = 5$. Write

$$\frac{x^{2}}{25} + \frac{y^{2}}{b^{2}} = 1.$$

The ellipse passes through $(2, 3)$:

$$\frac{4}{25} + \frac{9}{b^{2}} = 1 \implies \frac{9}{b^{2}} = \frac{21}{25} \implies b^{2} = \frac{75}{7}.$$

Hence

$$\frac{x^{2}}{25} + \frac{y^{2}}{75/7} = 1, \qquad \text{or equivalently} \qquad 3x^{2} + 7y^{2} = 75.$$