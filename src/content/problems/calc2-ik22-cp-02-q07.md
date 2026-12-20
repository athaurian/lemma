---
id: "calc2-ik22-cp-02-q07"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^{2}}$$

## Hint

Taylor expand $e^{x}$, or apply L'Hôpital twice.

## Solution

The form is $\frac{0}{0}$. Using the Taylor expansion $e^{x} = 1 + x + \frac{x^{2}}{2} + O(x^{3})$,

$$\frac{e^{x} - 1 - x}{x^{2}} = \frac{\frac{x^{2}}{2} + O(x^{3})}{x^{2}} \to \frac{1}{2}.$$

With L'Hôpital's rule twice:

$$\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^{2}} = \lim_{x \to 0} \frac{e^{x} - 1}{2x} = \lim_{x \to 0} \frac{e^{x}}{2} = \frac{1}{2}.$$
