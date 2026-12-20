---
id: "calc2-ik22-cp-06b-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 24
question_label: "B4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q24.py"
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

$$f(x,y) = e^{xy}; \qquad x^{3} + y^{3} = 16$$

## Hint

The exponential is increasing, so optimize the product $xy$ on the curve. Divide the two Lagrange equations to show $x = y$, then bound $xy$ with AM-GM.

## Solution

Set up

$$L = e^{xy} - \lambda(x^{3} + y^{3} - 16).$$

The Lagrange equations are

$$y e^{xy} = 3\lambda x^{2}, \qquad x e^{xy} = 3\lambda y^{2}, \qquad x^{3} + y^{3} = 16.$$

Since the constraint forces $x$ and $y$ to be nonzero, dividing the first equation by the second gives $\frac{y}{x^{2}} = \frac{x}{y^{2}}$, hence $x^{3} = y^{3}$ and $x = y$. Then $2x^{3} = 16$, so $x = y = 2$ and $f(2,2) = e^{4}$.

For $x, y > 0$, AM-GM gives $x^{3} + y^{3} \ge 2(xy)^{3/2}$, so $16 \ge 2(xy)^{3/2}$ and $xy \le 4$, with equality exactly at $x = y = 2$. If $xy < 0$, then $f = e^{xy} < 1 < e^{4}$. Hence $e^{4}$ is the maximum.

There is no minimum: as $x \to -\infty$ along the constraint, $y = \sqrt[3]{16 - x^{3}} \to \infty$ and $xy \to -\infty$, so $f \to 0$. The infimum $0$ is not attained.