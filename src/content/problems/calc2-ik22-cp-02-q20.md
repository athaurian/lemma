---
id: "calc2-ik22-cp-02-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 20
question_label: "20"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q20.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to \infty} x^{\frac{1}{x}}$$

## Hint

Take logarithms and use $\frac{\ln x}{x} \to 0$.

## Solution

Write $x^{\frac{1}{x}} = e^{\frac{\ln(x)}{x}}$. Since $\frac{\ln(x)}{x} \to 0$ as $x \to \infty$ (L'Hôpital applied to $\frac{\ln x}{x}$ gives $\frac{1/x}{1} \to 0$),

$$\lim_{x \to \infty} x^{\frac{1}{x}} = e^{0} = 1.$$
