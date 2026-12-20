---
id: "calc2-ik22-cp-06b-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q11.py"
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

$$f(x,y) = x^{2} + y^{2} + x^{2}y + 4$$

$$D = \{(x,y) \mid |x| \le 1,\ |y| \le 1\}$$

## Hint

The interior critical point is $(0,0)$. On the square boundary, check each of the four sides as a one-variable function.

## Solution

The gradient is

$$\nabla f = (2x(1 + y), 2y + x^{2}).$$

From $2x(1+y) = 0$: either $x = 0$ or $y = -1$. With $x = 0$, the second equation gives $y = 0$. With $y = -1$, it gives $x^{2} = 2$, which is outside $D$. So $(0,0)$ is the only interior critical point, with $f(0,0) = 4$.

On the boundary:

- $y = 1$, $-1 \le x \le 1$: $f = 2x^{2} + 5$, ranging from $5$ to $7$.
- $y = -1$, $-1 \le x \le 1$: $f = 5$, constant.
- $x = \pm 1$, $-1 \le y \le 1$: $f = y^{2} + y + 5$, ranging from $\frac{19}{4}$ at $y = -\frac{1}{2}$ to $7$ at $y = 1$.

Comparing all values, the absolute maximum is $7$ at $(\pm 1, 1)$ and the absolute minimum is $4$ at $(0,0)$.