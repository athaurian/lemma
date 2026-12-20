---
id: "calc2-ik22-cp-02-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to \infty} \frac{\ln(x)}{\sqrt{x}}$$

## Hint

The form is $\frac{\infty}{\infty}$. Apply L'Hôpital once and simplify the powers of $x$.

## Solution

The form is $\frac{\infty}{\infty}$. Apply L'Hôpital's rule:

$$\lim_{x \to \infty} \frac{\ln(x)}{\sqrt{x}} = \lim_{x \to \infty} \frac{\frac{1}{x}}{\frac{1}{2\sqrt{x}}} = \lim_{x \to \infty} \frac{2\sqrt{x}}{x} = \lim_{x \to \infty} \frac{2}{\sqrt{x}} = 0.$$
