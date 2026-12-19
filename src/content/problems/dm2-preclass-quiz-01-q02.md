---
id: "dm2-preclass-quiz-01-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 01 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-01"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "14"
  - "4"
  - "-15"
  - "10"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 01_ Attempt review.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 incorrect (0.00/10.00)."
  - "Four numeric fill-ins. The recorded attempt answers (7, 2, -8, 12) are attempt data, not part of the statement, so they were removed from the Problem section and the official values are in Rubric Notes."
  - "The review prints each accepted value as 'One possible correct answer is', so the platform allows alternative equivalent entries."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Jika 200 dibagi dengan 14,

1. berapa hasil baginya? [Blank]
2. berapa sisa hasil baginya? [Blank]

Jika -200 dibagi dengan 14,

3. berapa hasil baginya? [Blank]
4. berapa sisa hasil baginya? [Blank]

## Hint

Use the division algorithm $n = dq + r$ with $0 \le r < d$. For the negative dividend, choose the quotient so that the remainder stays nonnegative.

## Solution

The division algorithm writes every integer $n$ as $n = dq + r$ with divisor $d = 14$ and remainder $0 \le r < 14$.

For $n = 200$:

$$200 = 14 \cdot 14 + 4 = 196 + 4,$$

so the quotient is $\boxed{14}$ and the remainder is $\boxed{4}$.

For $n = -200$: the remainder must still satisfy $0 \le r < 14$. Since $14 \cdot (-15) = -210$ and $-210 + 10 = -200$,

$$-200 = 14 \cdot (-15) + 10,$$

so the quotient is $\boxed{-15}$ and the remainder is $\boxed{10}$. The truncated choice $q = -14$ would give $-200 = 14 \cdot (-14) - 4$ with remainder $-4$, which violates $0 \le r < 14$.

## Rubric Notes

Point weight printed in the source: 10.00, attempt scored 0.00/10.00 (Question 2, state Incorrect).

Official answers (verbatim from the review, each prefixed "One possible correct answer is"):
- hasil bagi 200 oleh 14: 14
- sisa 200 oleh 14: 4
- hasil bagi -200 oleh 14: -15
- sisa -200 oleh 14: 10

The recorded attempt entered 7, 2, -8, 12. All four official values were re-checked with Python (`divmod`) and match.
