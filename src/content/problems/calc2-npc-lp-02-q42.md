---
id: "calc2-npc-lp-02-q42"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 42
question_label: "21"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q42.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_0^\infty \frac{1}{e^x+1}\,dx$$

## Hint

Write $\frac{1}{e^x+1} = 1 - \frac{e^x}{e^x+1}$.

## Solution

$$\frac{1}{e^x+1} = \frac{1+e^x-e^x}{e^x+1} = 1 - \frac{e^x}{e^x+1}.$$

Hence

$$\int_0^\infty \frac{dx}{e^x+1} = \left[x - \ln(e^x+1)\right]_0^\infty = \left[-\ln(1+e^{-x})\right]_0^\infty = 0+\ln 2 = \boxed{\ln 2}.$$

The integral is convergent.
