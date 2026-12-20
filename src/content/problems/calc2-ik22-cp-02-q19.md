---
id: "calc2-ik22-cp-02-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 19
question_label: "19"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0} \left(1 - 2x\right)^{\frac{1}{x}}$$

## Hint

Take logarithms: $\frac{1}{x}\ln(1-2x)$ is a $\frac{0}{0}$ form.

## Solution

Let $y = (1-2x)^{\frac{1}{x}}$. Then

$$\ln(y) = \frac{\ln(1-2x)}{x}.$$

The form is $\frac{0}{0}$. L'Hôpital's rule gives

$$\lim_{x \to 0} \ln(y) = \lim_{x \to 0} \frac{\frac{-2}{1-2x}}{1} = -2.$$

Hence $y \to e^{-2}$ and

$$\lim_{x \to 0} (1-2x)^{\frac{1}{x}} = e^{-2}.$$
