---
id: "calc2-ik22-cp-01-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 40
question_label: "17"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q40.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Soal Integral section. The paper numbers this section 1-23 separately from Soal Turunan, which makes question_label repeat the other section's labels."
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah:

$$\int_{0}^{3} \frac{1}{1+x}\,dx$$

## Hint

An antiderivative of $\frac{1}{1+x}$ is $\ln(1+x)$ on this interval. Then apply the fundamental theorem.

## Solution

For $x \ge 0$,

$$\int \frac{1}{1+x}\,dx = \ln(1+x) + C.$$

Therefore

$$\int_{0}^{3} \frac{1}{1+x}\,dx = \ln(1+x)\Big|_{0}^{3} = \ln(4) - \ln(1) = \ln(4).$$
