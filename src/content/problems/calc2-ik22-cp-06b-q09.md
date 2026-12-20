---
id: "calc2-ik22-cp-06b-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q09.py"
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

$$f(x,y) = x^{2} + y^{2} - 2x$$

$D$ adalah wilayah segitiga terdekat dengan titik sudut $(2, 0)$, $(0, 2)$, $(0, -2)$.

## Hint

Check the interior critical point, then parametrize each of the three edges and compare the endpoint and edge-critical values.

## Solution

The gradient is

$$\nabla f = (2x - 2, 2y),$$

so the only interior critical point is $(1,0)$, with $f(1,0) = -1$. It lies inside the triangle because $1 \ge 0$ and $|0| \le 2 - 1$.

On the edges:

- $x = 0$, $-2 \le y \le 2$: $f = y^{2}$, ranging from $0$ at $(0,0)$ to $4$ at $(0,\pm 2)$.
- $y = 2 - x$, $0 \le x \le 2$: $f = 2x^{2} - 6x + 4$, whose minimum is $-\frac{1}{2}$ at $\left(\frac{3}{2},\frac{1}{2}\right)$ and whose maximum is $4$ at $(0,2)$.
- $y = x - 2$, $0 \le x \le 2$: $f = 2x^{2} - 6x + 4$, with minimum $-\frac{1}{2}$ at $\left(\frac{3}{2},-\frac{1}{2}\right)$ and maximum $4$ at $(0,-2)$.

Comparing all values, the absolute maximum is $4$ at $(0,\pm 2)$ and the absolute minimum is $-1$ at $(1,0)$.