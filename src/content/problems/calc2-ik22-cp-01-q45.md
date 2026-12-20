---
id: "calc2-ik22-cp-01-q45"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 45
question_label: "22"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q45.py"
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

$$\int_{0}^{1} \left(x^{\frac{4}{3}} - 2x^{\frac{1}{3}}\right)dx$$

## Hint

Apply the power rule to fractional exponents: $\int x^{p}\,dx = \frac{x^{p+1}}{p+1}$.

## Solution

By the power rule,

$$\int \left(x^{4/3} - 2x^{1/3}\right)dx = \frac{3}{7}x^{7/3} - 2\cdot\frac{3}{4}x^{4/3} = \frac{3}{7}x^{7/3} - \frac{3}{2}x^{4/3}.$$

Evaluating from $0$ to $1$,

$$\int_{0}^{1}\left(x^{4/3} - 2x^{1/3}\right)dx = \frac{3}{7} - \frac{3}{2} = \frac{6-21}{14} = -\frac{15}{14}.$$
