---
id: "calc2-ik22-cp-01-q35"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 35
question_label: "12"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q35.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Soal Integral section. The paper numbers this section 1-23 separately from Soal Turunan, which makes question_label repeat the other section's labels."
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
  - "The printed factor (5x+1) does not match du = 3(5x^2+1) for u = 5x^3+3x-8. The problem is solved by expansion exactly as printed, and (5x^2+1) was likely intended."
---

## Problem

Carilah:

$$\int (5x+1)(5x^{3}+3x-8)^{6}\,dx$$

## Hint

The derivative of $5x^{3}+3x-8$ is $15x^{2}+3$, which the factor $5x+1$ does not provide. Expand the power and integrate term by term.

## Solution

With $u = 5x^{3}+3x-8$ the substitution would require $du = (15x^{2}+3)\\,dx$, but the printed factor is $5x+1$, so substitution does not apply. Expand instead.

$$(5x^{3}+3x-8)^{6} = \sum_{k=0}^{6}\binom{6}{k}(5x^{3}+3x)^{k}(-8)^{6-k}.$$

Multiplying by $5x+1$ and integrating each term gives the polynomial

$$F(x) = \frac{x}{5173168}\,P(x) + C,$$

where

$$P(x) = 20207687500x^{19} + 4254250000x^{18} + 80830750000x^{17} - 211110900000x^{16} + 87903440625x^{15} - 746876130000x^{14} + 1066965900000x^{13} - 808804920000x^{12} + 2936581147500x^{11} - 3080210042000x^{10} + 2541292914160x^{9} - 6151879653920x^{8} + 5091978361470x^{7} - 3632444113584x^{6} + 7079252788608x^{5} - 4528218799104x^{4} + 1946766581760x^{3} - 4131912744960x^{2} + 1864658059264x + 1356114952192.$$
