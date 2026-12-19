---
id: "dm2-postclass-quiz-01-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 01 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-01-a"
question_number: 1
question_label: "1A"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ1/PCQ-01-AB-solusi-scele.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ1/PCQ-01-AB-solusi-scele.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it does not print the question stem. The Problem section keeps the printed solution line verbatim, with the solved values replaced by blanks."
  - "Tipe A and Tipe B are two quiz codes printed on one sheet, so each variant is filed as its own problem (paper slugs -a and -b), following the earlier -ab units."
  - "Academic year and term inferred from the printed date (Kamis, 5 Februari 2026) as 2025/2026 Even."
  - "The task type is inferred: only the solution is printed, so the blank form could be a fill-in or a check of the printed claim. Flagged for review."
---

## Problem

Jika $-321$ dibagi 15, maka hasil baginya adalah $\ldots$ dan sisa hasil baginya adalah $\ldots$

## Hint

Use the division algorithm $n = dq + r$ with $0 \le r < d$. For a negative dividend, round the quotient down so that the remainder stays nonnegative.

## Solution

The division algorithm writes an integer $n$ as $n = dq + r$ with divisor $d = 15$ and remainder $0 \le r < 15$.

For $n = -321$, the largest multiple of 15 not exceeding $-321$ is $15 \cdot (-22) = -330$, so $q = -22$ and

$$-321 = 15 \cdot (-22) + 9 = -330 + 9.$$

The remainder $r = 9$ satisfies $0 \le 9 < 15$, so the quotient is $\boxed{-22}$ and the remainder is $\boxed{9}$.

Truncating toward zero instead gives $-321 = 15 \cdot (-21) - 6$, which produces the invalid remainder $-6$, so the quotient must be rounded down, not toward zero.

## Rubric Notes

Point weight printed in the source: 20 points (Tipe A and Tipe B share the numbered item).

Official solution, verbatim (math in KaTeX):

- Jika $-321$ dibagi 15, maka hasil baginya adalah $-22$ dan sisa hasil baginya adalah $9$
- Karena $-321 = 15 \cdot (-22) + 9$

Re-checked with Python: `divmod(-321, 15)` returns `(-22, 9)`, which matches.
