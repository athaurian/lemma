---
id: "calc2-ik22-cp-06b-q30"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q30.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Cari nilai ekstrim dari fungsi yang diberikan dengan memenuhi kedua batasan.

$$f(x,y,z) = x + 2y; \qquad x + y + z = 1; \qquad y^{2} + z^{2} = 4$$

## Hint

Use two multipliers, one per constraint. The first constraint is linear, so one multiplier is determined immediately.

## Solution

Set up

$$L = x + 2y - \lambda(x + y + z - 1) - \mu(y^{2} + z^{2} - 4).$$

The Lagrange equations are

$$1 = \lambda, \qquad 2 = \lambda + 2\mu y, \qquad 0 = \lambda + 2\mu z, \qquad x + y + z = 1, \qquad y^{2} + z^{2} = 4.$$

With $\lambda = 1$: $2\mu y = 1$ and $2\mu z = -1$, so $y = -z$ (as $\mu \ne 0$). Then $y^{2} + z^{2} = 2z^{2} = 4$, giving $z = \pm\sqrt{2}$ and $y = \mp\sqrt{2}$. Finally $x = 1 - y - z = 1$.

Hence $f = 1 + 2y$ takes the maximum $1 + 2\sqrt{2}$ at $(1,\sqrt{2},-\sqrt{2})$ and the minimum $1 - 2\sqrt{2}$ at $(1,-\sqrt{2},\sqrt{2})$.