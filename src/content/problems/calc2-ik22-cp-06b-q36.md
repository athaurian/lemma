---
id: "calc2-ik22-cp-06b-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q36.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Cari nilai ekstrim dari $f$ pada wilayah yang diberikan.

$$f(x,y) = e^{-xy}; \qquad x^{2} + 4y^{2} \le 1$$

## Hint

The exponential is decreasing in $xy$, so find the range of the product $xy$ on the ellipse by writing $x = \cos\theta$, $y = \frac{1}{2}\sin\theta$.

## Solution

The gradient is

$$\nabla f = \left(-y e^{-xy}, -x e^{-xy}\right),$$

so the only interior critical point is $(0,0)$, with $f(0,0) = 1$.

On the boundary ellipse write $x = \cos\theta$ and $y = \frac{1}{2}\sin\theta$. Then

$$xy = \frac{1}{2}\sin\theta\cos\theta = \frac{1}{4}\sin(2\theta),$$

so $xy$ ranges over $\left[-\frac{1}{4}, \frac{1}{4}\right]$. Because $e^{-t}$ is decreasing,

$$f = e^{-xy} \in \left[e^{-1/4}, e^{1/4}\right].$$

The maximum $e^{1/4}$ occurs at $xy = -\frac{1}{4}$, for example at $\left(-\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{4}\right)$, and the minimum $e^{-1/4}$ occurs at $xy = \frac{1}{4}$, for example at $\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{4}\right)$. The interior value $1$ lies between them.