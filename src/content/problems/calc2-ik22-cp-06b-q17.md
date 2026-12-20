---
id: "calc2-ik22-cp-06b-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Cari jarak paling dekat titik $(2, 0, -3)$ ke bidang $x + y + z = 1$.

## Hint

Use the point-to-plane distance formula, or minimize the squared distance subject to the plane equation.

## Solution

For a plane $ax + by + cz = d$ and a point $(x_0,y_0,z_0)$, the distance is

$$\frac{|ax_0 + by_0 + cz_0 - d|}{\sqrt{a^{2} + b^{2} + c^{2}}}.$$

With $(a,b,c) = (1,1,1)$, $d = 1$ and $(x_0,y_0,z_0) = (2,0,-3)$,

$$\text{distance} = \frac{|2 + 0 - 3 - 1|}{\sqrt{3}} = \frac{2}{\sqrt{3}} = \frac{2\sqrt{3}}{3}.$$