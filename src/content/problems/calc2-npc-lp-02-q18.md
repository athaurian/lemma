---
id: "calc2-npc-lp-02-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 18
question_label: "18"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The radicand-like argument 96x^2 - e^x becomes negative for x > 8.947, so the printed limit at infinity is undefined."
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to \infty} \frac{24x^2}{\ln(96x^2 - e^x)}$$

## Hint

Check the domain first. The logarithm requires $96x^2 - e^x > 0$.

## Solution

The expression is defined only when $96x^2 - e^x > 0$. The equation $96x^2 = e^x$ has a positive solution $x_0 \approx 8.947$, and for every $x > x_0$ we have $e^x > 96x^2$, so $\ln(96x^2 - e^x)$ is undefined for all sufficiently large $x$.

Therefore the limit as $x \to \infty$ does not exist. (Approaching $x_0$ from below, $96x^2 - e^x \to 0^+$, so the denominator goes to $-\infty$ and the quotient approaches $0$, but the function is not defined past $x_0$.)
