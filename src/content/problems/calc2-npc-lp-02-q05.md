---
id: "calc2-npc-lp-02-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \frac{100x}{\ln(100x + e^x)}$$

## Hint

Both the numerator and the logarithm are zero at $x = 0$, giving a $\frac{0}{0}$ form. Apply l'Hôpital once.

## Solution

At $x = 0$ the numerator is $0$ and $\ln(100x+e^x) = \ln 1 = 0$. By l'Hôpital,

$$\lim_{x \to 0} \frac{100x}{\ln(100x+e^x)} = \lim_{x \to 0} \frac{100}{\frac{100+e^x}{100x+e^x}} = \lim_{x \to 0} \frac{100(100x+e^x)}{100+e^x}.$$

As $x \to 0$ this has limit $\frac{100(0+1)}{100+1}$, hence

$$\lim_{x \to 0} \frac{100x}{\ln(100x + e^x)} = \boxed{\frac{100}{101}}.$$
