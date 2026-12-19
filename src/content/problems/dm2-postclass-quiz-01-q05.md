---
id: "dm2-postclass-quiz-01-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 01 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-01-a"
question_number: 3
question_label: "3A"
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
---

## Problem

$(2AF)_{16} = (\ldots)_{10}$

## Hint

Expand in powers of 16, remembering that $A = 10$ and $F = 15$.

## Solution

Write the hexadecimal number with place values $16^2 = 256$, $16^1 = 16$ and $16^0 = 1$, and replace the digits by $A = 10$ and $F = 15$:

$$(2AF)_{16} = 2 \cdot 256 + 10 \cdot 16 + 15 \cdot 1 = 512 + 160 + 15 = \boxed{687}.$$

## Rubric Notes

Point weight printed in the source: 20 points (Tipe A and Tipe B share the numbered item).

Official solution, verbatim (math in KaTeX, the source writes products by juxtaposition):

- $(2AF)_{16} = (687)_{10}$
- karena $(2AF)_{16} = (2) \, 256 + (10) \cdot 16 + (15) \, 1 = 512 + 160 + 15 = 687$

Re-checked with Python: `int("2AF", 16)` returns `687`.
