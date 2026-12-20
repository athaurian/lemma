---
id: "calc2-ik22-cp-06b-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 40
question_label: "B20"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q40.py"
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

Cari dimensi balok yang memiliki volume terbesar jika luas permukaan totalnya adalah 64 cm$^{2}$.

## Hint

For a box with sides $a,b,c$, the surface area is $2(ab+bc+ca) = 64$ and the volume is $abc$. The Lagrange equations force all three sides to be equal.

## Solution

Let the sides be $a, b, c > 0$. Maximize

$$V = abc \quad \text{subject to} \quad 2(ab + bc + ca) = 64,$$

or equivalently $ab + bc + ca = 32$. Set up

$$L = abc - \lambda(ab + bc + ca - 32).$$

The Lagrange equations are

$$bc = \lambda(b + c), \qquad ac = \lambda(a + c), \qquad ab = \lambda(a + b).$$

Dividing the first by the second,

$$\frac{b}{a} = \frac{b+c}{a+c} \implies b(a+c) = a(b+c) \implies bc = ac \implies b = a.$$

Similarly, comparing the first and third equations gives $c = a$. Hence the box is a cube, and

$$3a^{2} = 32, \qquad a = \sqrt{\frac{32}{3}} = \frac{4\sqrt{6}}{3}\ \text{cm}.$$

The maximum volume is

$$V = a^{3} = \left(\frac{32}{3}\right)^{3/2} = \frac{128\sqrt{6}}{9}\ \text{cm}^{3}.$$

AM-GM confirms it: from $\frac{ab+bc+ca}{3} \ge (a^{2}b^{2}c^{2})^{1/3}$ we get $\frac{32}{3} \ge V^{2/3}$, so $V \le \left(\frac{32}{3}\right)^{3/2}$ with equality exactly when $a = b = c$.