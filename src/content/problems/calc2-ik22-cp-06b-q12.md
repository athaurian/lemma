---
id: "calc2-ik22-cp-06b-q12"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q12.py"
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

$$f(x,y) = x^{4} + y^{4} - 4xy + 2$$

$$D = \{(x,y) \mid 0 \le x \le 3,\ 0 \le y \le 2\}$$

## Hint

Solve the interior critical-point equations, then treat each of the four sides of the rectangle as a one-variable function.

## Solution

The gradient is

$$\nabla f = (4x^{3} - 4y, 4y^{3} - 4x).$$

The first equation gives $y = x^{3}$ and the second gives $x = y^{3}$, hence $x = x^{9}$ and $x \in \{0, 1\}$ inside $D$. The interior critical points are $(0,0)$ and $(1,1)$, with $f(0,0) = 2$ and $f(1,1) = 0$.

On the boundary:

- $x = 0$, $0 \le y \le 2$: $f = y^{4} + 2$, ranging from $2$ to $18$.
- $x = 3$, $0 \le y \le 2$: $f = y^{4} - 12y + 83$, with minimum $83 - 9\sqrt[3]{3}$ at $y = \sqrt[3]{3}$ and maximum $83$ at $y = 0$.
- $y = 0$, $0 \le x \le 3$: $f = x^{4} + 2$, ranging from $2$ to $83$.
- $y = 2$, $0 \le x \le 3$: $f = x^{4} - 8x + 18$, with minimum $18 - 6\sqrt[3]{2}$ at $x = \sqrt[3]{2}$ and maximum $75$ at $x = 3$.

Comparing all values, the absolute maximum is $83$ at $(3,0)$ and the absolute minimum is $0$ at $(1,1)$.