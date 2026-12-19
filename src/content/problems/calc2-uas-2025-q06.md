---
id: "calc2-uas-2025-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
---

## Problem

6. Tentukan nilai minimum dan maksimum dari $f(x, y) = x^2 + y^2 - 2y + 1$ pada daerah $R = \{(x, y) : x^2 + y^2 \le 4\}$. Jelaskan jawaban Anda.

## Hint

The disk is closed and bounded, so the extrema are attained. Compare the interior critical points with the extrema on the boundary circle.

## Solution

Write $f(x, y) = x^2 + (y-1)^2$. Since $f$ is continuous on the closed disk $R$, it attains a minimum and a maximum there.

Interior: $\nabla f = (2x, 2y - 2) = (0,0)$ gives the critical point $(0, 1)$, with $f(0,1) = 0$.

Boundary $x^2 + y^2 = 4$: substituting $x^2 = 4 - y^2$ gives $f = (4 - y^2) + y^2 - 2y + 1 = 5 - 2y$ with $y \in [-2, 2]$, so the boundary values range from $5 - 2(2) = 1$ at $(0, 2)$ up to $5 - 2(-2) = 9$ at $(0, -2)$.

Comparing the candidates: the minimum is $0$, attained at $(0, 1)$, and the maximum is $9$, attained at $(0, -2)$.