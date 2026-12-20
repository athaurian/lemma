---
id: "calc2-ik22-cp-06b-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q13.py"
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

$$f(x,y) = 4x + 6y - x^{2} - y^{2}$$

$$D = \{(x,y) \mid 0 \le x \le 4,\ 0 \le y \le 5\}$$

## Hint

The interior critical point is the vertex of two downward parabolas. Then check the four sides of the rectangle.

## Solution

The gradient is

$$\nabla f = (4 - 2x, 6 - 2y),$$

so the only interior critical point is $(2,3)$, with $f(2,3) = 8 + 18 - 4 - 9 = 13$.

On the boundary:

- $x = 0$, $0 \le y \le 5$: $f = 6y - y^{2}$, with maximum $9$ at $y = 3$ and minimum $0$ at $y = 0$.
- $x = 4$, $0 \le y \le 5$: $f = 6y - y^{2}$, with the same range.
- $y = 0$, $0 \le x \le 4$: $f = 4x - x^{2}$, with maximum $4$ at $x = 2$ and minimum $0$ at $x = 0$ or $x = 4$.
- $y = 5$, $0 \le x \le 4$: $f = -x^{2} + 4x + 5$, with maximum $9$ at $x = 2$ and minimum $5$ at the endpoints.

Comparing all values, the absolute maximum is $13$ at $(2,3)$ and the absolute minimum is $0$ at $(0,0)$ and $(4,0)$.