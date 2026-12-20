---
id: "calc2-npc-lp-02-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 38
question_label: "17"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{-\infty}^0 \frac{1}{(x-1)^3}\,dx$$

## Hint

$\frac{d}{dx}\left(-\frac{1}{2(x-1)^2}\right) = \frac{1}{(x-1)^3}$.

## Solution

$$\int_{-\infty}^0 \frac{dx}{(x-1)^3} = \left[-\frac{1}{2(x-1)^2}\right]_{-\infty}^0 = -\frac{1}{2}-0 = \boxed{-\frac{1}{2}}.$$

The integral is convergent.
