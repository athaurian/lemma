---
id: "calc2-npc-lp-02-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The numerator has limit -199 at x = 0, hence the printed limit is -infinity rather than a finite value."
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \frac{e^x - \ln(x+1) - 200}{2x^2}$$

## Hint

Check whether the numerator is zero at $x = 0$ before applying l'Hôpital.

## Solution

As $x \to 0$, $e^x \to 1$ and $\ln(x+1) \to 0$, so the numerator has limit $1 - 0 - 200 = -199$, while the denominator $2x^2 \to 0^+$. Therefore the quotient tends to $-\infty$:

$$\lim_{x \to 0} \frac{e^x - \ln(x+1) - 200}{2x^2} = \boxed{-\infty}.$$

The limit is not a finite number, so l'Hôpital's rule, which requires a $\frac{0}{0}$ or $\frac{\infty}{\infty}$ form, does not apply here.
