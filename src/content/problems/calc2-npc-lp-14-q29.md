---
id: "calc2-npc-lp-14-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 29
question_label: "D5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian D problem 5 is printed identically to problem 4."
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R} xy\,dA$$ dengan transformasi $x=2u+v$, $y=u-v$ dan daerah pada bidang $uv$ diberikan oleh $0\le u\le 2$ dan $-1\le v\le 1$

## Hint

This problem is printed identically to problem 4, so the same transformation and region apply.

## Solution

The statement is the same as problem 4. From $x=2u+v$, $y=u-v$:

$$|J| = 3,\qquad xy = 2u^{2}-uv-v^{2},$$

so

$$\int_{0}^{2}\int_{-1}^{1}(2u^{2}-uv-v^{2})\cdot 3\,dv\,du = 3\int_{0}^{2}\Big(4u^{2}-\frac{2}{3}\Big)\,du = \boxed{28}$$
