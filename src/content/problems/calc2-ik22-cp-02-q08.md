---
id: "calc2-ik22-cp-02-q08"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0} \frac{x3^{x}}{3^{x} - 1}$$

## Hint

The form is $\frac{0}{0}$. Apply L'Hôpital once, remembering that $\frac{d}{dx}3^{x} = 3^{x}\ln 3$.

## Solution

The form is $\frac{0}{0}$. Apply L'Hôpital's rule, differentiating $3^{x}$ as $3^{x}\ln 3$:

$$\lim_{x \to 0} \frac{x3^{x}}{3^{x} - 1} = \lim_{x \to 0} \frac{3^{x} + x3^{x}\ln 3}{3^{x}\ln 3} = \frac{1 + 0}{\ln 3} = \frac{1}{\ln 3}.$$
