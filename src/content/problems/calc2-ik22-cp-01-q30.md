---
id: "calc2-ik22-cp-01-q30"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 30
question_label: "7"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q30.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Soal Integral section. The paper numbers this section 1-23 separately from Soal Turunan, so question_label repeats the other section's labels."
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah:

$$\int 5\sec^{2}(5x+1)\,dx$$

## Hint

Substitute $u = 5x+1$ and use the standard integral $\int \sec^{2}(u)\,du = \tan(u)$.

## Solution

Let $u = 5x+1$, so $du = 5\\,dx$. Then

$$\int 5\sec^{2}(5x+1)\,dx = \int \sec^{2}(u)\,du = \tan(u) + C = \tan(5x+1) + C.$$
