---
id: "calc2-ik22-cp-06b-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 27
question_label: "B7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q27.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Gunakan metode Lagrange multipliers untuk mencari nilai maksimum dan minimum dari fungsi yang diberikan dengan memenuhi batasan yang diberikan.

$$f(x,y,z) = x^{2} + y^{2} + z^{2}; \qquad x^{4} + y^{4} + z^{4} = 1$$

## Hint

Substitute $u = x^{2}$, $v = y^{2}$, $w = z^{2}$ to get a linear objective on the sphere $u^{2} + v^{2} + w^{2} = 1$ in the octant. Then use Cauchy-Schwarz.

## Solution

Let $u = x^{2}$, $v = y^{2}$, $w = z^{2}$, so $u, v, w \ge 0$ and

$$u + v + w = f, \qquad u^{2} + v^{2} + w^{2} = 1.$$

By Cauchy-Schwarz,

$$(u + v + w)^{2} \le 3(u^{2} + v^{2} + w^{2}) = 3,$$

so $f \le \sqrt{3}$, with equality at $u = v = w = \frac{1}{\sqrt{3}}$, that is $x^{2} = y^{2} = z^{2} = \frac{1}{\sqrt{3}}$. This is the maximum.

Also $(u + v + w)^{2} = u^{2} + v^{2} + w^{2} + 2(uv + vw + wu) \ge 1$, so $f \ge 1$, with equality when two of $u,v,w$ are zero, for example at $(1,0,0)$. This is the minimum.

The Lagrange equations for $u+v+w$ subject to $u^{2}+v^{2}+w^{2}=1$ give the same cases: $1 = 2\lambda u = 2\lambda v = 2\lambda w$ at an interior point, while boundary points with one or two zero variables give $f = 1$.