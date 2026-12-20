---
id: "calc2-ik22-cp-06b-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q14.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Carilah nilai maksimum absolut dan minimum absolut fungsi $f$ berikut pada himpunan $D$.

$$f(x,y) = 2x^{3} + y^{4}$$

$$D = \{(x,y) \mid x^{2} + y^{2} \le 1\}$$

## Hint

Check the interior critical point, then study the boundary circle with $x=\cos\theta$, $y=\sin\theta$ and maximize the resulting one-variable function.

## Solution

The gradient is

$$\nabla f = (6x^{2}, 4y^{3}),$$

so the only interior critical point is $(0,0)$, with $f(0,0) = 0$.

On the boundary circle write $x = \cos\theta$ and $y = \sin\theta$. Then

$$g(\theta) = 2\cos^{3}\theta + \sin^{4}\theta.$$

With $c = \cos\theta \in [-1,1]$ and $\sin^{2}\theta = 1 - c^{2}$,

$$g = 2c^{3} + (1 - c^{2})^{2} = c^{4} + 2c^{3} - 2c^{2} + 1 = h(c).$$

Now $h'(c) = 2c(2c^{2} + 3c - 2) = 2c(2c - 1)(c + 2)$, so the critical values in $[-1,1]$ are $c = 0$ and $c = \frac{1}{2}$. Evaluating,

$$h(-1) = -2, \qquad h(0) = 1, \qquad h\left(\frac{1}{2}\right) = \frac{13}{16}, \qquad h(1) = 2.$$

The absolute maximum is therefore $2$ at $(1,0)$ and the absolute minimum is $-2$ at $(-1,0)$. The interior value $0$ does not improve either one.