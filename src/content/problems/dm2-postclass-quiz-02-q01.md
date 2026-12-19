---
id: "dm2-postclass-quiz-02-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe X (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-x"
question_number: 1
question_label: "1X"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Ketika menghitung $7^{145} \pmod{144}$ menerapkan algoritma pemangkatan modular dengan ekspansi biner, jelaskan mengapa kita perlu menghitung $7^{32} \pmod{144}$?

## Hint

Binary exponentiation reaches $7^{128}$ by repeated squaring, and each squaring doubles the exponent, so the chain necessarily passes through $7^{32}$.

## Solution

The exponent in binary is

$$145 = 128 + 16 + 1 = 2^{7} + 2^{4} + 2^{0},$$

so the modular product rule gives

$$7^{145} \equiv 7^{128} \cdot 7^{16} \cdot 7^{1} \pmod{144}.$$

Binary exponentiation computes the powers $7^{1}, 7^{2}, 7^{4}, \ldots$ by repeated squaring, since $7^{2k} = (7^{k})^{2}$. In particular,

$$7^{64} \equiv (7^{32})^{2} \pmod{144}, \qquad 7^{128} \equiv (7^{64})^{2} \pmod{144}.$$

The factor $7^{128}$ cannot be assembled without first squaring $7^{32}$: $7^{32}$ is the intermediate value from which $7^{64}$, and then $7^{128}$, are obtained.

Cross-check with Python: pow(7, 32, 144) = 49, pow(7, 64, 144) = 97 and pow(7, 128, 144) = 49, and indeed $49^{2} \equiv 97$ and $97^{2} \equiv 49 \pmod{144}$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- $145 = 128 + 16 + 1$
- $145 = 2^{7} + 2^{4} + 2^{0}$
- $7^{145} \pmod{144}$ dapat dinyatakan sebagai $7^{128+16+1} \pmod{144}$
- Penyelesaiannya bisa dikerjakan dengan menerapkan corollary
- $7^{128+16+1} \pmod{144} = 7^{128}\, 7^{16}\, 7^{1} \pmod{144}$
- $= (7^{128} \pmod{144} \cdot 7^{16} \pmod{144} \cdot 7^{1} \pmod{144}) \pmod{144}$
- Perhitungan $7^{32} \pmod{144}$ diperlukan untuk menghitung $7^{128} \pmod{144}$
- Dengan penerapan corollary, perhitungan $7^{128} \pmod{144}$ bisa dikerjakan sebagai berikut
- $7^{128} \pmod{144} = (7^{64} \pmod{144} \cdot 7^{64} \pmod{144}) \pmod{144}$
- dan $7^{64} \pmod{144} = (7^{32} \pmod{144} \cdot 7^{32} \pmod{144}) \pmod{144}$
