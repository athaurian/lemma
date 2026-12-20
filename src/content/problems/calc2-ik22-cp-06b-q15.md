---
id: "calc2-ik22-cp-06b-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q15.py"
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

$$f(x,y) = xy$$

$$D = \{(x,y) \mid x \ge 0,\ y \ge 0,\ x^{2} + y^{2} \le 1\}$$

## Hint

On the quarter disk the function is non-negative. Find the largest value on the circular arc, where $xy = \frac{1}{2}\sin(2\theta)$.

## Solution

The gradient is

$$\nabla f = (y, x),$$

so the only interior critical point is $(0,0)$, with $f(0,0) = 0$. On the two straight edges $x = 0$ and $y = 0$ the function is also $0$.

On the circular arc write $x = \cos\theta$ and $y = \sin\theta$ with $0 \le \theta \le \frac{\pi}{2}$. Then

$$f = \cos\theta\sin\theta = \frac{1}{2}\sin(2\theta),$$

which reaches its maximum $\frac{1}{2}$ at $\theta = \frac{\pi}{4}$ and its minimum $0$ at both endpoints.

The absolute maximum is $\frac{1}{2}$ at $\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$ and the absolute minimum is $0$, attained on the axes $x = 0$ or $y = 0$.