---
id: "calc2-ik22-cp-02-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 0} \left(x^{2}\right)^{3x}$$

## Hint

Rewrite $a^{b}$ as $e^{b\ln a}$ and use $x\ln\left|x\right| \to 0$.

## Solution

Rewrite the expression using $a^{b} = e^{b\ln a}$:

$$\left(x^{2}\right)^{3x} = e^{3x\ln\left(x^{2}\right)} = e^{6x\ln\left|x\right|}.$$

Since $x \to 0$ and $\left|x\right| \to 0$, the product $x\ln\left|x\right| \to 0$. Therefore the exponent $\to 0$ and

$$\lim_{x \to 0} \left(x^{2}\right)^{3x} = e^{0} = 1.$$
