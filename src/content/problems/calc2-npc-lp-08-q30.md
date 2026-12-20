---
id: "calc2-npc-lp-08-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
  - "x = 8 lies outside the curve (x ranges over [0, 4]), so no polar point exists. The printed value may be a typo, and it is kept verbatim."
---

## Problem

Carilah persamaan polar untuk kurva yang direpresentasikan oleh persamaan kartesian berikut, kemudian tentukan titik polar pada $x = a$ yang diberikan

$(x^{2} + y^{2})^{2} - 4x(x^{2} + y^{2}) = 0, \qquad x = 8$

## Hint

Substitute $x^{2} + y^{2} = r^{2}$ and $x = r\cos\theta$, then factor.

## Solution

With $x^{2} + y^{2} = r^{2}$ and $x = r\cos\theta$,
$r^{4} - 4r^{3}\cos\theta = 0 \implies r^{3}\left(r - 4\cos\theta\right) = 0.$
Besides the pole, the curve is $r = 4\cos\theta$, the circle $(x - 2)^{2} + y^{2} = 4$.

At $x = 8$: the circle only reaches $x = 4$, and the pole is at $x = 0$. Formally, $x = r\cos\theta = 4\cos^{2}\theta \le 4$, so no point of the curve has $x = 8$. There is no polar point to report for this value.
