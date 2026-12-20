---
id: "calc2-ik22-cp-02-q16"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 16
question_label: "16"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q16.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0^{+}} \left(\frac{1}{x} - \frac{1}{e^{x} - 1}\right)$$

## Hint

Combine into one fraction, then expand $e^{x}$ to second order.

## Solution

Combine into a single fraction:

$$\frac{1}{x} - \frac{1}{e^{x} - 1} = \frac{e^{x} - 1 - x}{x\left(e^{x} - 1\right)}.$$

With $e^{x} - 1 - x \sim \frac{x^{2}}{2}$ and $e^{x} - 1 \sim x$,

$$\frac{e^{x} - 1 - x}{x\left(e^{x} - 1\right)} \sim \frac{\frac{x^{2}}{2}}{x \cdot x} = \frac{1}{2}.$$

Hence the limit is $\frac{1}{2}$.
