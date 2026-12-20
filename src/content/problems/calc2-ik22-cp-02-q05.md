---
id: "calc2-ik22-cp-02-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0^{-}} \frac{\sin(x) + \tan(x)}{4 - 2e^{-x} - 2e^{x}}$$

## Hint

The form is $\frac{0}{0}$. Apply L'Hôpital once, then look at the sign of the new denominator for $x < 0$.

## Solution

Both the numerator and the denominator $\to 0$, so the limit has the form $\frac{0}{0}$. Apply L'Hôpital's rule:

$$\lim_{x \to 0^{-}} \frac{\sin(x) + \tan(x)}{4 - 2e^{-x} - 2e^{x}} = \lim_{x \to 0^{-}} \frac{\cos(x) + \sec^{2}(x)}{2e^{-x} - 2e^{x}}.$$

The numerator $\to 1 + 1 = 2$. The denominator equals $2\left(e^{-x} - e^{x}\right)$, which is positive for $x < 0$ and $\to 0$. Hence the ratio $\to +\infty$. The limit is not finite: the expression diverges to $+\infty$.
