---
id: "calc2-ik22-cp-06a-q55"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 55
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q55.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{dz}{dt}$ atau $\frac{dw}{dt}$

$$w = xe^{y/z}, \quad x = t^{2}, \quad y = 1-t, \quad z = 1+2t$$

## Hint

The exponent is a quotient $y/z$, so treat it with the quotient rule.

## Solution

The partials are

$$w_{x} = e^{y/z}, \quad w_{y} = \frac{x}{z}e^{y/z}, \quad w_{z} = -\frac{xy}{z^{2}}e^{y/z}.$$

By the chain rule,

$$\frac{dw}{dt} = e^{y/z}\left(2t - \frac{t^{2}}{z} - \frac{2t^{2}y}{z^{2}}\right).$$

Since $z = 1+2t$ and $y = 1-t$,

$$\frac{t^{2}}{z} + \frac{2t^{2}y}{z^{2}} = \frac{t^{2}(z+2y)}{z^{2}} = \frac{t^{2}\bigl((1+2t)+2(1-t)\bigr)}{z^{2}} = \frac{3t^{2}}{z^{2}}.$$

Hence

$$\frac{dw}{dt} = e^{\frac{1-t}{1+2t}}\left(2t - \frac{3t^{2}}{(1+2t)^{2}}\right).$$
