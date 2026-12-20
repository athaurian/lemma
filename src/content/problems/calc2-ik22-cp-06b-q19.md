---
id: "calc2-ik22-cp-06b-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Cari titik pada kerucut $z^{2} = x^{2} + y^{2}$ yang paling dekat dengan titik $(4, 2, 0)$.

## Hint

Minimize the squared distance and eliminate $z^{2}$ with the cone equation. The result is a sum of two squares plus a constant.

## Solution

Minimize

$$d^{2} = (x - 4)^{2} + (y - 2)^{2} + z^{2}$$

subject to $z^{2} = x^{2} + y^{2}$. Substituting,

$$d^{2} = (x - 4)^{2} + (y - 2)^{2} + x^{2} + y^{2} = 2x^{2} - 8x + 16 + 2y^{2} - 4y + 4.$$

Completing the squares,

$$d^{2} = 2(x - 2)^{2} + 2(y - 1)^{2} + 10.$$

The minimum is $10$ at $x = 2$ and $y = 1$, and then $z^{2} = 5$, so $z = \pm\sqrt{5}$. The closest points are $(2, 1, \sqrt{5})$ and $(2, 1, -\sqrt{5})$, at distance $\sqrt{10}$.