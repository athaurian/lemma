---
id: "calc2-ik22-cp-02-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 17
question_label: "17"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to \infty} \left(x - \ln(x)\right)$$

## Hint

Factor out $x$ and recall that $\frac{\ln x}{x} \to 0$.

## Solution

As $x \to \infty$,

$$x - \ln(x) = x\left(1 - \frac{\ln(x)}{x}\right).$$

Since $\frac{\ln(x)}{x} \to 0$ and $x \to \infty$, the product $\to \infty$. So

$$\lim_{x \to \infty} \left(x - \ln(x)\right) = \infty.$$
