---
id: "calc2-ik22-cp-02-q06"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0} \frac{9x^{2}}{\ln(\cos(3x))}$$

## Hint

The form is $\frac{0}{0}$. Apply L'Hôpital once, using $\frac{d}{dx}\ln(\cos(3x)) = -3\tan(3x)$, then use $\tan(3x) \sim 3x$.

## Solution

The form is $\frac{0}{0}$. Apply L'Hôpital's rule, using $\frac{d}{dx}\ln(\cos(3x)) = -3\tan(3x)$:

$$\lim_{x \to 0} \frac{9x^{2}}{\ln(\cos(3x))} = \lim_{x \to 0} \frac{18x}{-3\tan(3x)} = \lim_{x \to 0} \frac{-6x}{\tan(3x)}.$$

Since $\tan(3x) \sim 3x$ as $x \to 0$,

$$\lim_{x \to 0} \frac{-6x}{\tan(3x)} = \frac{-6}{3} = -2.$$
