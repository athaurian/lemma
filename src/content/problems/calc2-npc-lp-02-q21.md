---
id: "calc2-npc-lp-02-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 2: Integral Tak Wajar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-02"
question_number: 21
question_label: "21"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-02-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP02 - Integral Tak Wajar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika ada, carilah nilai limit dari

$$\lim_{x \to 0} \left(\frac{1}{\ln(x+\sqrt{x^2+1})} - \frac{1}{x}\right)$$

## Hint

$\ln(x+\sqrt{x^2+1}) = \operatorname{asinh} x$ has the expansion $x - \frac{x^3}{6} + O(x^5)$.

## Solution

Let $f(x) = \ln(x+\sqrt{x^2+1})$. Then $f(0) = 0$ and $f'(x) = \frac{1}{\sqrt{x^2+1}}$, so $f'(0) = 1$, $f''(0) = 0$, $f'''(0) = -1$, giving $f(x) = x - \frac{x^3}{6} + O(x^5)$. Then

$$\frac{1}{f(x)} - \frac{1}{x} = \frac{x - f(x)}{x f(x)} = \frac{\frac{x^3}{6} + O(x^5)}{x^2 + O(x^4)} = \frac{\frac{x}{6} + O(x^3)}{1 + O(x^2)} \to 0.$$

Hence

$$\lim_{x \to 0} \left(\frac{1}{\ln(x+\sqrt{x^2+1})} - \frac{1}{x}\right) = \boxed{0}.$$
