---
id: "calc2-ik22-cp-06b-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q18.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Cari titik pada bidang $x - 2y + 3z = 6$ yang paling dekat dengan titik $(0, 1, 1)$.

## Hint

Move from the given point along the normal vector $(1,-2,3)$ until you hit the plane.

## Solution

The normal vector of the plane is $\mathbf{n} = (1,-2,3)$ and $\|\mathbf{n}\|^{2} = 1 + 4 + 9 = 14$. For $P_0 = (0,1,1)$,

$$\mathbf{n}\cdot P_0 = 0 - 2 + 3 = 1,$$

while the plane is $\mathbf{n}\cdot P = 6$. The closest point is

$$P = P_0 + \frac{6 - \mathbf{n}\cdot P_0}{\|\mathbf{n}\|^{2}}\,\mathbf{n} = (0,1,1) + \frac{5}{14}(1,-2,3) = \left(\frac{5}{14}, \frac{2}{7}, \frac{29}{14}\right).$$

As a check, $\frac{5}{14} - 2\cdot\frac{4}{14} + 3\cdot\frac{29}{14} = \frac{84}{14} = 6$. The distance is

$$\frac{|1 - 6|}{\sqrt{14}} = \frac{5}{\sqrt{14}}.$$