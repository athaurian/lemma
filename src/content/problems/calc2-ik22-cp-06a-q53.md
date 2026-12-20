---
id: "calc2-ik22-cp-06a-q53"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 53
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q53.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{dz}{dt}$ atau $\frac{dw}{dt}$

$$z = \tan^{-1}\left(\frac{y}{x}\right), \quad x = e^{t}, \quad y = 1-e^{-t}$$

## Hint

Differentiate $\frac{y}{x}$ by the quotient rule, then apply the chain rule for $\tan^{-1}$.

## Solution

With $\frac{d}{du}\tan^{-1}u = \frac{1}{1+u^{2}}$ and $u = y/x$,

$$\frac{dz}{dt} = \frac{1}{1+\frac{y^{2}}{x^{2}}}\cdot\frac{y'x - yx'}{x^{2}} = \frac{y'x - yx'}{x^{2}+y^{2}}.$$

Here $x' = e^{t}$ and $y' = e^{-t}$, so $y'x = 1$ and $yx' = (1-e^{-t})e^{t} = e^{t}-1$. Thus

$$\frac{dz}{dt} = \frac{1-(e^{t}-1)}{e^{2t}+(1-e^{-t})^{2}} = \frac{2-e^{t}}{e^{2t}+(1-e^{-t})^{2}}.$$
