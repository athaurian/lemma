---
id: "calc2-ik22-cp-02-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0} \frac{\cos(x) - 1 + \frac{1}{2}x^{2}}{x^{4}}$$

## Hint

Expand $\cos(x)$ to order $x^{4}$.

## Solution

Use the Taylor expansion $\cos(x) = 1 - \frac{x^{2}}{2} + \frac{x^{4}}{24} + O(x^{6})$:

$$\frac{\cos(x) - 1 + \frac{1}{2}x^{2}}{x^{4}} = \frac{\frac{x^{4}}{24} + O(x^{6})}{x^{4}} \to \frac{1}{24}.$$

Equivalently, apply L'Hôpital's rule four times.
