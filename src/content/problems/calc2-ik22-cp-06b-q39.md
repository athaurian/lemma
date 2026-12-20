---
id: "calc2-ik22-cp-06b-q39"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 39
question_label: "B19"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q39.py"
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

Cari volume balok terbesar di oktan pertama yang memiliki tiga sisi pada bidang koordinat dan satu sudut berada pada bidang $x + 2y + 3z = 6$.

## Hint

If the vertex on the plane is $(x,y,z)$, the box has volume $V = xyz$ and the constraint is $x + 2y + 3z = 6$ with $x,y,z \ge 0$.

## Solution

Let the vertex on the plane be $(x,y,z)$ with $x, y, z \ge 0$. The box has sides $x$, $y$, $z$, so maximize

$$V = xyz \quad \text{subject to} \quad x + 2y + 3z = 6.$$

Set up

$$L = xyz - \lambda(x + 2y + 3z - 6).$$

The Lagrange equations are

$$yz = \lambda, \qquad xz = 2\lambda, \qquad xy = 3\lambda.$$

Dividing the first by the second gives $\frac{y}{x} = \frac{1}{2}$, so $x = 2y$. Dividing the first by the third gives $\frac{z}{x} = \frac{1}{3}$, so $x = 3z$. Hence $x = 2y = 3z$, and the constraint becomes

$$x + x + x = 3x = 6,$$

so $x = 2$, $y = 1$ and $z = \frac{2}{3}$. The maximum volume is

$$V = 2 \cdot 1 \cdot \frac{2}{3} = \frac{4}{3}.$$

AM-GM confirms it: $x \cdot 2y \cdot 3z \le \left(\frac{x+2y+3z}{3}\right)^{3} = 8$, so $6xyz \le 8$ and $xyz \le \frac{4}{3}$.