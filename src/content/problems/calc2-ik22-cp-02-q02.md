---
id: "calc2-ik22-cp-02-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0^{+}} \frac{\sin(x) - 4x}{2x^{2}}$$

## Hint

The form is $\frac{0}{0}$. Apply L'Hôpital once and watch the sign of the denominator as $x \to 0^{+}$.

## Solution

The limit has the form $\frac{0}{0}$. Apply L'Hôpital's rule:

$$\lim_{x \to 0^{+}} \frac{\sin(x) - 4x}{2x^{2}} = \lim_{x \to 0^{+}} \frac{\cos(x) - 4}{4x}.$$

As $x \to 0^{+}$, $\cos(x) - 4 \to -3$ and $4x \to 0^{+}$, so the ratio $\to -\infty$. The limit is not a finite number: the expression diverges to $-\infty$.
