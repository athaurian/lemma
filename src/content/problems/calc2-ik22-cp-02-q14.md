---
id: "calc2-ik22-cp-02-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q14.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0} \frac{\sqrt{1+2x} - \sqrt{1-4x}}{x}$$

## Hint

Rationalize the numerator with the conjugate $\sqrt{1+2x} + \sqrt{1-4x}$.

## Solution

Multiply numerator and denominator by the conjugate:

$$\frac{\sqrt{1+2x} - \sqrt{1-4x}}{x} = \frac{(1+2x) - (1-4x)}{x\left(\sqrt{1+2x} + \sqrt{1-4x}\right)} = \frac{6x}{x\left(\sqrt{1+2x} + \sqrt{1-4x}\right)} = \frac{6}{\sqrt{1+2x} + \sqrt{1-4x}}.$$

Hence

$$\lim_{x \to 0} \frac{\sqrt{1+2x} - \sqrt{1-4x}}{x} = \frac{6}{1 + 1} = 3.$$
