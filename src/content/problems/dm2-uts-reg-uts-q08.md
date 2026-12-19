---
id: "dm2-uts-reg-uts-q08"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 8
question_label: "8"
points: 5
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-uts-reg-uts-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 8 correct (5.00/5.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
  - "The six submitted values are each marked correct in the review, which is the only printed answer key for this question."
---

## Problem

Tentukan enam suku pertama dari barisan yang direpresentasikan oleh fungsi pembangkit berikut.

$$G(z) = \frac{2z^2 - 5}{3z - 1}$$

Jawaban: $\ldots$, $\ldots$, $\ldots$, $\ldots$, $\ldots$, $\ldots$.

## Hint

Rewrite the generating function as a geometric series: divide numerator and denominator by $-1$ to get $(5 - 2z^2) \cdot \frac{1}{1 - 3z}$, then read off coefficients.

## Solution

Divide numerator and denominator by $-1$:

$$G(z) = \frac{5 - 2z^2}{1 - 3z} = (5 - 2z^2)\sum_{n \ge 0} 3^n z^n.$$

Reading coefficients by degree:

- $z^0$: $5 \cdot 1 = 5$
- $z^1$: $5 \cdot 3 = 15$
- $z^n$ for $n \ge 2$: $5 \cdot 3^n - 2 \cdot 3^{n-2}$

So the first six terms are

$$5,\ 15,\ 45 - 2 = 43,\ 135 - 6 = 129,\ 405 - 18 = 387,\ 1215 - 54 = 1161.$$

The same values follow from $(3z - 1)G(z) = 2z^2 - 5$, which gives $g_0 = 5$, $g_1 = 3g_0 = 15$, $g_2 = 3g_1 - 2 = 43$ and $g_n = 3g_{n-1}$ for $n \ge 3$.
