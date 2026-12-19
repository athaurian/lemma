---
id: "dm2-postclass-quiz-02-q13"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Z (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-z"
question_number: 1
question_label: "1Z"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Ketika menghitung $7^{137} \pmod{136}$ menerapkan algoritma pemangkatan modular dengan ekspansi biner, jelaskan mengapa kita perlu menghitung $7^{32} \pmod{136}$?

## Hint

Binary exponentiation reaches $7^{128}$ by repeated squaring, and each squaring doubles the exponent, so the chain necessarily passes through $7^{32}$.

## Solution

The exponent in binary is

$$137 = 128 + 8 + 1 = 2^{7} + 2^{3} + 2^{0},$$

so the modular product rule gives

$$7^{137} \equiv 7^{128} \cdot 7^{8} \cdot 7^{1} \pmod{136}.$$

Binary exponentiation computes the powers $7^{1}, 7^{2}, 7^{4}, \ldots$ by repeated squaring, since $7^{2k} = (7^{k})^{2}$. In particular,

$$7^{64} \equiv (7^{32})^{2} \pmod{136}, \qquad 7^{128} \equiv (7^{64})^{2} \pmod{136}.$$

The factor $7^{128}$ cannot be assembled without first squaring $7^{32}$: $7^{32}$ is the intermediate value from which $7^{64}$, and then $7^{128}$, are obtained.

Cross-check with Python: pow(7, 32, 136) = 1, and squaring keeps the chain at $1$, in agreement with pow(7, 64, 136) = 1 and pow(7, 128, 136) = 1.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- $137 = 128 + 8 + 1$.
- $137 = 2^{7} + 2^{3} + 2^{0}$.
- $7^{137} \pmod{136}$ dapat dinyatakan sebagai $7^{128+8+1} \pmod{136}$.
- Penyelesaiannya bisa dikerjakan dengan menerapkan corollary.
- $7^{128+8+1} \pmod{136} = 7^{128}\, 7^{8}\, 7^{1} \pmod{136}$.
- $= (7^{128} \pmod{136} \cdot 7^{8} \pmod{136} \cdot 7^{1} \pmod{136}) \pmod{136}$.
- Perhitungan $7^{32} \pmod{136}$ diperlukan untuk menghitung $7^{128} \pmod{136}$.
- Dengan penerapan corollary, perhitungan $7^{128} \pmod{136}$ bisa dikerjakan sebagai berikut.
- $7^{128} \pmod{136} = (7^{64} \pmod{136} \cdot 7^{64} \pmod{136}) \pmod{136}$.
- dan $7^{64} \pmod{136} = (7^{32} \pmod{136} \cdot 7^{32} \pmod{136}) \pmod{136}$.
