---
id: "calc2-ik22-cp-06b-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q10.py"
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

$$f(x,y) = x + y - xy$$

$D$ adalah wilayah segitiga terdekat dengan titik sudut $(0, 0)$, $(0, 2)$, $(4, 0)$.

## Hint

Find the interior critical point and test it against the three edges, each of which is a one-variable quadratic or linear function.

## Solution

The gradient is

$$\nabla f = (1 - y, 1 - x),$$

so the only interior critical point is $(1,1)$, with $f(1,1) = 1$. It lies inside the triangle since $1 \le 2 - \frac{1}{2}$.

On the edges:

- $x = 0$, $0 \le y \le 2$: $f = y$, ranging from $0$ to $2$.
- $y = 0$, $0 \le x \le 4$: $f = x$, ranging from $0$ to $4$.
- $y = 2 - \frac{x}{2}$, $0 \le x \le 4$: $f = \frac{x^{2}}{2} - \frac{3x}{2} + 2$, with minimum $\frac{7}{8}$ at $\left(\frac{3}{2},\frac{5}{4}\right)$ and maximum $4$ at $(4,0)$.

Comparing all values, the absolute maximum is $4$ at $(4,0)$ and the absolute minimum is $0$ at $(0,0)$.