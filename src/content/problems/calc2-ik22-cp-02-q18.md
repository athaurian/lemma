---
id: "calc2-ik22-cp-02-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 18
question_label: "18"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q18.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0^{+}} x^{\sqrt{x}}$$

## Hint

Rewrite as $e^{\sqrt{x}\ln x}$. The exponent $\to 0$ even though $\ln x \to -\infty$.

## Solution

Write

$$x^{\sqrt{x}} = e^{\sqrt{x}\ln(x)}.$$

As $x \to 0^{+}$, $\ln(x) \to -\infty$ but $\sqrt{x}\ln(x) \to 0$. To see this, set $t = \sqrt{x}$, so the exponent is $2t\ln(t)$ and $t\ln(t) \to 0$ as $t \to 0^{+}$. Therefore

$$\lim_{x \to 0^{+}} x^{\sqrt{x}} = e^{0} = 1.$$
