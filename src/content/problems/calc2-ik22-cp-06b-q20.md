---
id: "calc2-ik22-cp-06b-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q20.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Cari titik pada permukaan $y^{2} = 9 + xz$ yang paling dekat dengan titik origin.

## Hint

Minimize $x^{2} + y^{2} + z^{2}$ after substituting $y^{2} = 9 + xz$, then complete the square in $x$ and $z$.

## Solution

The squared distance from the origin to a point on the surface is

$$d^{2} = x^{2} + y^{2} + z^{2} = x^{2} + (9 + xz) + z^{2} = x^{2} + xz + z^{2} + 9.$$

Completing the square,

$$x^{2} + xz + z^{2} = \left(x + \frac{z}{2}\right)^{2} + \frac{3z^{2}}{4} \ge 0,$$

with equality only when $x = z = 0$. Hence $d^{2} \ge 9$, and the minimum $9$ is attained at $x = z = 0$, where $y^{2} = 9$, so $y = \pm 3$.

The closest points are $(0, 3, 0)$ and $(0, -3, 0)$, at distance $3$.