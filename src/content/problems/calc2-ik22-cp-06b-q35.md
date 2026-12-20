---
id: "calc2-ik22-cp-06b-q35"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 35
question_label: "B15"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q35.py"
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

$$f(x,y) = 2x^{2} + 3y^{2} - 4x - 5; \qquad x^{2} + y^{2} \le 16$$

## Hint

Find the interior critical point, then set $x^{2} = 16 - y^{2}$ (or parametrize) on the boundary circle.

## Solution

The gradient is

$$\nabla f = (4x - 4, 6y),$$

so the only interior critical point is $(1,0)$, with

$$f(1,0) = 2 - 4 - 5 = -7.$$

On the boundary $x^{2} + y^{2} = 16$, substitute $y^{2} = 16 - x^{2}$:

$$f = 2x^{2} + 3(16 - x^{2}) - 4x - 5 = -x^{2} - 4x + 43, \qquad -4 \le x \le 4.$$

The derivative $-2x - 4$ vanishes at $x = -2$, where $f = 47$. At the endpoints, $f(-4) = 43$ and $f(4) = 11$.

Comparing all values, the absolute maximum is $47$ at $(-2, \pm 2\sqrt{3})$ and the absolute minimum is $-7$ at $(1,0)$.