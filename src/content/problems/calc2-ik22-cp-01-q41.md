---
id: "calc2-ik22-cp-01-q41"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 41
question_label: "18"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q41.py"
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

$$\int_{0}^{\frac{\pi}{2}} \sin^{8}(x)\,dx$$

## Hint

Use the Wallis reduction $\int_{0}^{\pi/2}\sin^{n}(x)\,dx = \frac{n-1}{n}\int_{0}^{\pi/2}\sin^{n-2}(x)\,dx$ for even $n$.

## Solution

For even $n$,

$$W_{n} = \int_{0}^{\pi/2}\sin^{n}(x)\,dx = \frac{n-1}{n}W_{n-2}, \qquad W_{0} = \frac{\pi}{2}.$$

Applying it repeatedly,

$$W_{8} = \frac{7}{8}\cdot\frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{105}{384}\cdot\frac{\pi}{2} = \frac{35\pi}{256}.$$
