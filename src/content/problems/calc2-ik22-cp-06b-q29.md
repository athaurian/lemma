---
id: "calc2-ik22-cp-06b-q29"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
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

$$f(x_{1}, x_{2}, \ldots, x_{n}) = x_{1} + x_{2} + \cdots + x_{n}; \qquad x_{1}^{2} + x_{2}^{2} + \cdots + x_{n}^{2} = 1$$

## Hint

Every partial derivative of the constraint is $2x_i$, so all Lagrange equations have the same form. Conclude that all $x_i$ are equal, then use the constraint.

## Solution

Set up

$$L = \sum_{i=1}^{n} x_i - \lambda\left(\sum_{i=1}^{n} x_i^{2} - 1\right).$$

For every $i$,

$$\frac{\partial L}{\partial x_i} = 1 - 2\lambda x_i = 0,$$

so $x_i = \frac{1}{2\lambda}$, the same value $c$ for all $i$. The constraint gives

$$n c^{2} = 1, \qquad c = \pm\frac{1}{\sqrt{n}}.$$

Hence

$$f = n c = \pm\sqrt{n}.$$

The constraint set is a sphere, which is closed and bounded, so these stationary values are the maximum $\sqrt{n}$ at $\left(\frac{1}{\sqrt{n}}, \ldots, \frac{1}{\sqrt{n}}\right)$ and the minimum $-\sqrt{n}$ at $\left(-\frac{1}{\sqrt{n}}, \ldots, -\frac{1}{\sqrt{n}}\right)$.

The same bounds follow from Cauchy-Schwarz:

$$|f| = \left|\sum_{i=1}^{n} x_i\right| \le \sqrt{n}\sqrt{\sum_{i=1}^{n} x_i^{2}} = \sqrt{n}.$$