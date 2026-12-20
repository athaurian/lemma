---
id: "calc2-ik22-cp-02-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q13.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 1^{+}} \ln(x)\tan\left(\frac{\pi x}{2}\right)$$

## Hint

Shift to $t = x - 1$ and turn the tangent into a cotangent.

## Solution

Set $t = x - 1 > 0$. Then $x = 1 + t$ and

$$\ln(1+t)\tan\left(\frac{\pi}{2} + \frac{\pi t}{2}\right) = -\ln(1+t)\cot\left(\frac{\pi t}{2}\right) = -\frac{\ln(1+t)}{\tan\left(\frac{\pi t}{2}\right)}.$$

As $t \to 0^{+}$, $\ln(1+t) \sim t$ and $\tan\left(\frac{\pi t}{2}\right) \sim \frac{\pi t}{2}$, so

$$\lim_{x \to 1^{+}} \ln(x)\tan\left(\frac{\pi x}{2}\right) = -\frac{1}{\frac{\pi}{2}} = -\frac{2}{\pi}.$$
