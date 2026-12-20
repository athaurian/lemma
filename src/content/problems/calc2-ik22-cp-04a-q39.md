---
id: "calc2-ik22-cp-04a-q39"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 39
question_label: "B19"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q39.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04A - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan persamaan kerucut yang memenuhi parameter-parameter berikut ini.

Hiperbola, asymptote $2x \pm 4y = 0$, vertex $(8, 0)$

## Hint

Split the asymptote pair into two lines to read their slopes. For a horizontal hyperbola the slopes are $\pm \frac{b}{a}$.

## Solution

The pair $2x \pm 4y = 0$ consists of the lines

$$2x + 4y = 0 \implies y = -\frac{1}{2}x, \qquad 2x - 4y = 0 \implies y = \frac{1}{2}x.$$

They cross at the origin, so the center is $(0, 0)$. The vertex $(8, 0)$ lies on the $x$-axis, which makes the transverse axis horizontal with $a = 8$, and the asymptote slopes are $\pm \frac{b}{a} = \pm \frac{1}{2}$, which gives $b = 4$ and $b^{2} = 16$. Hence

$$\frac{x^{2}}{64} - \frac{y^{2}}{16} = 1.$$