---
id: "calc2-ik22-cp-05-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed instruction repeats 'persamaan cartesius' although the listed equations are polar. Transcribed verbatim."
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah persamaan cartesius untuk kurva yang direpresentasikan oleh persamaan cartesius berikut.

$$r = 2\sin(3\theta)$$

## Hint

Use $\sin 3\theta = 3\sin\theta - 4\sin^{3}\theta$, then replace $\sin\theta$ by $\frac{y}{r}$ and clear the powers of $r$ with $r^{2} = x^{2} + y^{2}$.

## Solution

Write $\sin 3\theta = 3\sin\theta - 4\sin^{3}\theta = \sin\theta\left(3 - 4\sin^{2}\theta\right) = \sin\theta\left(3\cos^{2}\theta - \sin^{2}\theta\right)$.

Since $\sin\theta = \frac{y}{r}$ and $\cos\theta = \frac{x}{r}$,

$$r = 2\sin\theta\left(3\cos^{2}\theta - \sin^{2}\theta\right) = 2\cdot\frac{y}{r}\left(3\frac{x^{2}}{r^{2}} - \frac{y^{2}}{r^{2}}\right) = \frac{2y\left(3x^{2} - y^{2}\right)}{r^{3}}.$$

Multiplying by $r^{3}$ and using $r^{2} = x^{2} + y^{2}$:

$$r^{4} = 2y\left(3x^{2} - y^{2}\right) \implies \left(x^{2} + y^{2}\right)^{2} = 2y\left(3x^{2} - y^{2}\right).$$
