---
id: "dm2-postclass-quiz-01-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 01 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-01-a"
question_number: 2
question_label: "2A"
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
  - "Rubric-only unit: the solution sheet is the only source and it does not print the question stem. The Problem section keeps the printed solution line verbatim, with the solved value replaced by a blank."
  - "Tipe A and Tipe B are two quiz codes printed on one sheet, so each variant is filed as its own problem (paper slugs -a and -b), following the earlier -ab units."
  - "Academic year and term inferred from the printed date (Kamis, 5 Februari 2026) as 2025/2026 Even."
  - "The task type is inferred: only the solution is printed, so the blank form could be a fill-in or a check of the printed claim. Flagged for review."
---

## Problem

Jika diketahui $2148 \equiv 3 \pmod{165}$ dan $1000 \equiv 10 \pmod{165}$ maka $2148002148 \equiv \ldots \pmod{165}$

## Hint

Write the big number in terms of the two given residues, then use that a product of congruences stays valid modulo 165. Reduce the final residue into the range $0$ to $164$.

## Solution

Since $1000 \equiv 10 \pmod{165}$,

$$1000^2 \equiv 10^2 = 100 \pmod{165}.$$

The number factors as

$$2148002148 = 2148 \cdot 1000^2 + 2148,$$

so reduce each factor with the given residues:

$$2148002148 \equiv 3 \cdot 100 + 3 = 303 \pmod{165}.$$

Finally $303 = 165 + 138$, hence $303 \equiv 138 \pmod{165}$ and

$$2148002148 \equiv \boxed{138} \pmod{165}.$$

## Rubric Notes

Point weight printed in the source: 20 points (Tipe A and Tipe B share the numbered item).

Official solution, verbatim (math in KaTeX, the source writes products with dots):

- Jika diketahui $2148 \equiv 3 \pmod{165}$ dan $1000 \equiv 10 \pmod{165}$ maka $2148002148 \equiv 138 \pmod{165}$
- karena $2148002148 = (2148) \cdot (1000) \cdot (1000) + 2148$
- sehingga $2148002148 \equiv 3 \cdot 10 \cdot 10 + 3 \equiv 303 \equiv 138 \pmod{165}$

Re-checked with Python: `2148002148 % 165` returns `138`, and `2148 % 165`, `1000 % 165` return `3`, `10`.
