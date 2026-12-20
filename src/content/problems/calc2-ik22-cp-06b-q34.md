---
id: "calc2-ik22-cp-06b-q34"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 34
question_label: "B14"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q34.py"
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

$$f(x,y) = x^{2} + y^{2} + 4x - 4y; \qquad x^{2} + y^{2} \le 9$$

## Hint

Check the interior critical point first, then parametrize the boundary circle and compare. The interior value can beat the boundary minimum.

## Solution

The gradient is

$$\nabla f = (2x + 4, 2y - 4),$$

so the only interior critical point is $(-2,2)$, which lies in the disk, with

$$f(-2,2) = 4 + 4 - 8 - 8 = -8.$$

On the boundary $x^{2} + y^{2} = 9$, we have $f = 9 + 4x - 4y$. Writing $x = 3\cos\theta$ and $y = 3\sin\theta$,

$$4x - 4y = 12(\cos\theta - \sin\theta) = 12\sqrt{2}\cos\left(\theta + \frac{\pi}{4}\right),$$

which ranges over $[-12\sqrt{2}, 12\sqrt{2}]$. Hence the boundary values range from $9 - 12\sqrt{2} \approx -7.97$ to $9 + 12\sqrt{2} \approx 25.97$.

Comparing with the interior value $-8$, the absolute minimum is $-8$ at $(-2,2)$ and the absolute maximum is $9 + 12\sqrt{2}$ at $\left(\frac{3\sqrt{2}}{2}, -\frac{3\sqrt{2}}{2}\right)$.