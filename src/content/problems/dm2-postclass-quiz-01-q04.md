---
id: "dm2-postclass-quiz-01-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 01 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-01-b"
question_number: 2
question_label: "2B"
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

Jika diketahui $2974 \equiv 4 \pmod{165}$ dan $1000 \equiv 10 \pmod{165}$ maka $2974002974 \equiv \ldots \pmod{165}$

## Hint

Write the big number in terms of the two given residues, then use that a product of congruences stays valid modulo 165. Reduce the final residue into the range $0$ to $164$.

## Solution

Since $1000 \equiv 10 \pmod{165}$,

$$1000^2 \equiv 10^2 = 100 \pmod{165}.$$

The number factors as

$$2974002974 = 2974 \cdot 1000^2 + 2974,$$

so reduce each factor with the given residues:

$$2974002974 \equiv 4 \cdot 100 + 4 = 404 \pmod{165}.$$

Finally $404 = 2 \cdot 165 + 74$, hence $404 \equiv 74 \pmod{165}$ and

$$2974002974 \equiv \boxed{74} \pmod{165}.$$

## Rubric Notes

Point weight printed in the source: 20 points (Tipe A and Tipe B share the numbered item).

Official solution, verbatim (math in KaTeX, the source writes products with dots):

- Jika diketahui $2974 \equiv 4 \pmod{165}$ dan $1000 \equiv 10 \pmod{165}$ maka $2974002974 \equiv 74 \pmod{165}$
- karena $2974002974 = (2974) \cdot (1000) \cdot (1000) + 2974$
- sehingga $2974002974 \equiv 4 \cdot 10 \cdot 10 + 4 \equiv 404 \equiv 74 \pmod{165}$

Re-checked with Python: `2974002974 % 165` returns `74`, and `2974 % 165` returns `4`.
