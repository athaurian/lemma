---
id: "dm2-postclass-quiz-01-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 01 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-01-a"
question_number: 4
question_label: "4A"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ1/PCQ-01-AB-solusi-scele.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ1/PCQ-01-AB-solusi-scele.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it does not print the question stem. The Problem section keeps the printed solution line verbatim, with the solved value replaced by a blank."
  - "Tipe A and Tipe B are two quiz codes printed on one sheet, so each variant is filed as its own problem (paper slugs -a and -b), following the earlier -ab units."
  - "Academic year and term inferred from the printed date (Kamis, 5 Februari 2026) as 2025/2026 Even."
  - "The task type is inferred: only the solution is printed, so the blank form could be a fill-in or a check of the printed claim. Flagged for review."
  - "The source prints a stray closing parenthesis after 'Tuliskan diagram/cara mendapatkannya'."
---

## Problem

$(1234)_{10} = (\ldots)_{8}$

Tuliskan diagram/cara mendapatkannya)

## Hint

Divide by 8 repeatedly, then read the remainders from the last step back to the first.

## Solution

Repeatedly divide by 8 and collect the remainders:

$$
\begin{aligned}
1234 &= 154 \cdot 8 + 2\\
154 &= 19 \cdot 8 + 2\\
19 &= 2 \cdot 8 + 3\\
2 &= 0 \cdot 8 + 2
\end{aligned}
$$

Reading the remainders bottom to top gives $(1234)_{10} = (2322)_8$.

Check: $2 \cdot 512 + 3 \cdot 64 + 2 \cdot 8 + 2 = 1024 + 192 + 16 + 2 = 1234$.

## Rubric Notes

Point weight printed in the source: 20 points (Tipe A and Tipe B share the numbered item).

Official solution, verbatim (math in KaTeX): $(1234)_{10} = (2322)_8$, followed by the printed instruction `Tuliskan diagram/cara mendapatkannya)`.

The printed division ladder, verbatim (dots are products):

- $1234 = 154 \cdot 8 + 2$
- $154 = 19 \cdot 8 + 2$
- $19 = 2 \cdot 8 + 3$
- $2 = 0 \cdot 8 + 2$
- Sehingga hasilnya adalah 2322

Re-checked with Python: `oct(1234)` returns `0o2322`.
