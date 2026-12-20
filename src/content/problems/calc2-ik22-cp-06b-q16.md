---
id: "calc2-ik22-cp-06b-q16"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q16.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
  - "The third vertex is printed as (2, 2,) with a stray comma. It is transcribed as printed and the solution uses the quadrilateral with vertices (-2, 3), (2, 3), (2, 2), (-2, -2) in that order. If the intended vertex was (2, -2), the extreme values are unchanged (max 18, min -18)."
---

## Problem

Carilah nilai maksimum absolut dan minimum absolut fungsi $f$ berikut pada himpunan $D$.

$$f(x,y) = x^{3} - 3x - y^{3} + 12y$$

$D$ adalah wilayah segiempat yang titik sudutnya $(-2, 3)$, $(2, 3)$, $(2, 2,)$, $(-2, -2)$.

## Hint

Evaluate the interior critical points and then each of the four edges of the quadrilateral as a one-variable function.

## Solution

The gradient is

$$\nabla f = (3x^{2} - 3, -3y^{2} + 12),$$

so the critical points are $(\pm 1, \pm 2)$. Of these, $(-1,2)$ and $(1,2)$ lie inside $D$, with

$$f(-1,2) = 18, \qquad f(1,2) = 14.$$

On the edges:

- Top edge $y = 3$, $-2 \le x \le 2$: $f = x^{3} - 3x + 9$, ranging from $7$ to $11$.
- Right edge $x = 2$, $2 \le y \le 3$: $f = 2 - y^{3} + 12y$, ranging from $11$ at $y=3$ to $18$ at $y=2$.
- Diagonal edge $y = x$, $-2 \le x \le 2$: $f = 9x$, ranging from $-18$ to $18$.
- Left edge $x = -2$, $-2 \le y \le 3$: $f = -2 - y^{3} + 12y$, whose minimum is $-18$ at $y=-2$ and whose maximum is $14$ at $y=2$.

Comparing all values, the absolute maximum is $18$ at $(-1,2)$ and $(2,2)$, and the absolute minimum is $-18$ at $(-2,-2)$.