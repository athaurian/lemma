---
id: "dm2-postclass-quiz-02-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Y (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-y"
question_number: 1
question_label: "1Y"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
  - "The Y sheet's header prints 'Tipe Soal: X' on every page (template typo); the variant is filed as Y from its filename and its distinct problem values."
---
## Problem

Ketika menghitung $5^{137} \pmod{136}$ menerapkan algoritma pemangkatan modular dengan ekspansi biner, jelaskan mengapa kita perlu menghitung $5^{32} \pmod{136}$?

## Hint

Binary exponentiation reaches $5^{128}$ by repeated squaring, and each squaring doubles the exponent, so the chain necessarily passes through $5^{32}$.

## Solution

The exponent in binary is

$$137 = 128 + 8 + 1 = 2^{7} + 2^{3} + 2^{0},$$

so the modular product rule gives

$$5^{137} \equiv 5^{128} \cdot 5^{8} \cdot 5^{1} \pmod{136}.$$

Binary exponentiation computes the powers $5^{1}, 5^{2}, 5^{4}, \ldots$ by repeated squaring, since $5^{2k} = (5^{k})^{2}$. In particular,

$$5^{64} \equiv (5^{32})^{2} \pmod{136}, \qquad 5^{128} \equiv (5^{64})^{2} \pmod{136}.$$

The factor $5^{128}$ cannot be assembled without first squaring $5^{32}$: $5^{32}$ is the intermediate value from which $5^{64}$, and then $5^{128}$, are obtained.

Cross-check with Python: pow(5, 32, 136) = 1, and squaring keeps the chain at $1$, in agreement with pow(5, 64, 136) = 1 and pow(5, 128, 136) = 1.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- $137 = 128 + 8 + 1$.
- $137 = 2^{7} + 2^{3} + 2^{0}$.
- $5^{137} \pmod{136}$ dapat dinyatakan sebagai $5^{128+8+1} \pmod{136}$.
- Penyelesaiannya bisa dikerjakan dengan menerapkan corollary.
- $5^{128+8+1} \pmod{136} = 5^{128}\, 5^{8}\, 5^{1} \pmod{136}$.
- $= (5^{128} \pmod{136} \cdot 5^{8} \pmod{136} \cdot 5^{1} \pmod{136}) \pmod{136}$.
- Perhitungan $5^{32} \pmod{136}$ diperlukan untuk menghitung $5^{128} \pmod{136}$.
- Dengan penerapan corollary, perhitungan $5^{128} \pmod{136}$ bisa dikerjakan sebagai berikut.
- $5^{128} \pmod{136} = (5^{64} \pmod{136} \cdot 5^{64} \pmod{136}) \pmod{136}$.
- dan $5^{64} \pmod{136} = (5^{32} \pmod{136} \cdot 5^{32} \pmod{136}) \pmod{136}$.
