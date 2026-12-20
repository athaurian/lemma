---
id: "calc2-ik22-cp-02-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 1} \frac{x^{2} - 1}{x^{2} - x}$$

## Hint

Factor the numerator and the denominator, then cancel $x - 1$.

## Solution

Factor both the numerator and the denominator:

$$\frac{x^{2} - 1}{x^{2} - x} = \frac{(x-1)(x+1)}{x(x-1)} = \frac{x+1}{x}$$

for $x \neq 1$. Therefore

$$\lim_{x \to 1} \frac{x^{2} - 1}{x^{2} - x} = \lim_{x \to 1} \frac{x+1}{x} = \frac{2}{1} = 2.$$
