---
id: "dm2-postclass-quiz-01-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 01 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-01-b"
question_number: 5
question_label: "5B"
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

Pada himpunan $Z_{14}$ (modulo 14), maka invers penjumlahan dari 6 adalah $\ldots$

## Hint

Two residues are additive inverses modulo $n$ when their sum is $0$ modulo $n$.

## Solution

Write $Z_{14}$ for the residues modulo 14. An additive inverse of $6$ is a residue $x \in Z_{14}$ with

$$6 + x \equiv 0 \pmod{14}.$$

Since $6 + 8 = 14 \equiv 0 \pmod{14}$, the residue $\boxed{8}$ works. Equivalently $8 \equiv -6 \pmod{14}$. The inverse is unique: if $6 + y \equiv 0 \pmod{14}$ then $y \equiv -6 \equiv 8 \pmod{14}$.

## Rubric Notes

Point weight printed in the source: 20 points (Tipe A and Tipe B share the numbered item).

Official solution, verbatim (math in KaTeX):

- Pada himpunan $Z_{14}$ (modulo 14), maka invers penjumlahan dari 6 adalah 8
- Karena $(6 + 8) \bmod 14 = 0$

Re-checked with Python: `(6 + 8) % 14` returns `0`.
