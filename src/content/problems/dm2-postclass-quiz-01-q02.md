---
id: "dm2-postclass-quiz-01-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 01 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-01-b"
question_number: 1
question_label: "1B"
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

Jika $-432$ dibagi 15, maka hasil baginya adalah $\ldots$ dan sisa hasil baginya adalah $\ldots$

## Hint

Use the division algorithm $n = dq + r$ with $0 \le r < d$. For a negative dividend, round the quotient down so that the remainder stays nonnegative.

## Solution

The division algorithm writes an integer $n$ as $n = dq + r$ with divisor $d = 15$ and remainder $0 \le r < 15$.

For $n = -432$, the largest multiple of 15 not exceeding $-432$ is $15 \cdot (-29) = -435$, so $q = -29$ and

$$-432 = 15 \cdot (-29) + 3 = -435 + 3.$$

The remainder $r = 3$ satisfies $0 \le 3 < 15$, so the quotient is $\boxed{-29}$ and the remainder is $\boxed{3}$.

Truncating toward zero instead gives $-432 = 15 \cdot (-28) - 12$, which produces the invalid remainder $-12$, so the quotient must be rounded down, not toward zero.

## Rubric Notes

Point weight printed in the source: 20 points (Tipe A and Tipe B share the numbered item).

Official solution, verbatim (math in KaTeX):

- Jika $-432$ dibagi 15, maka hasil baginya adalah $-29$ dan sisa hasil baginya adalah $3$
- Karena $-432 = 15 \cdot (-29) + 3$

Re-checked with Python: `divmod(-432, 15)` returns `(-29, 3)`, which matches.
