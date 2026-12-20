---
id: "calc2-ik22-cp-06b-q38"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 38
question_label: "B18"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q38.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Carilah nilai berikut menggunakan Lagrange multipliers.

Cari tiga bilangan positif yang jumlahnya 12 dan jumlah kuadratnya adalah yang paling minimum.

## Hint

Minimize $x^{2}+y^{2}+z^{2}$ subject to $x+y+z=12$. The Lagrange equations give $2x = 2y = 2z$.

## Solution

Minimize $S = x^{2} + y^{2} + z^{2}$ subject to $x + y + z = 12$. Set up

$$L = x^{2} + y^{2} + z^{2} - \lambda(x + y + z - 12).$$

The Lagrange equations are

$$2x = \lambda, \qquad 2y = \lambda, \qquad 2z = \lambda,$$

so $x = y = z$. The constraint gives $3x = 12$, hence $x = y = z = 4$ and

$$S = 3 \cdot 16 = 48.$$

This is the minimum because

$$x^{2} + y^{2} + z^{2} = \frac{(x+y+z)^{2} + (x-y)^{2} + (y-z)^{2} + (z-x)^{2}}{3} = 48 + \frac{(x-y)^{2} + (y-z)^{2} + (z-x)^{2}}{3} \ge 48.$$