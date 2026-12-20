---
id: "calc2-ik22-cp-06b-q37"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 37
question_label: "B17"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q37.py"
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

Cari tiga bilangan positif yang jumlahnya 100 dan hasil kali mereka adalah maksimum.

## Hint

Maximize $xyz$ subject to $x+y+z=100$ with $x,y,z>0$. The Lagrange equations force all three numbers to be equal.

## Solution

Maximize $P = xyz$ subject to $x + y + z = 100$. Set up

$$L = xyz - \lambda(x + y + z - 100).$$

The Lagrange equations are

$$yz = \lambda, \qquad xz = \lambda, \qquad xy = \lambda.$$

Since the numbers are positive, dividing gives $x = y = z$. The constraint then gives $3x = 100$, so

$$x = y = z = \frac{100}{3}.$$

The product is

$$P = \left(\frac{100}{3}\right)^{3} = \frac{1\,000\,000}{27}.$$

AM-GM confirms this is the maximum: $\frac{x+y+z}{3} \ge \sqrt[3]{xyz}$, so $xyz \le \left(\frac{100}{3}\right)^{3}$ with equality exactly when the three numbers are equal.