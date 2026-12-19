---
id: "dm2-postclass-quiz-03-q08"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Beta (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-beta"
question_number: 4
question_label: "4-Beta"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Beta.pdf (p. 3-4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Beta.pdf (p. 3-4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "The flawed solution to critique is part of the question stem and is reproduced in the Problem section."
---

## Problem

Identifikasi kesalahan dalam penggunaan Fermat Little theorem dalam penyelesaian aritmatika modular berikut.

Koreksi langkah penyelesaian sehingga diperoleh solusi yang benar.

Soal: $242^{2560} \pmod{11}$

Penyelesaian

(1) $242^{2560} \pmod{11} = 242^{256 \cdot 10} \pmod{11}$

(2) $242^{256 \cdot 10} \pmod{11} = (242^{10})^{256} \pmod{11}$

(3) Karena $242^{10} \pmod{11} = 1$

(4) dan $1^{256} = 1$

(5) maka, $242^{2560} \pmod{11} = 1$

## Hint

Fermat's little theorem requires the base to be nonzero modulo the prime. Check whether 11 divides 242 before applying it.

## Solution

Fermat's little theorem says $a^{p-1} \equiv 1 \pmod{p}$ when $p$ is prime and $p \nmid a$. It does not apply here with $a = 242$, because

$$242 = 2 \cdot 11^{2},$$

so $242 \equiv 0 \pmod{11}$. Step (3) claims $242^{10} \equiv 1 \pmod{11}$, but in fact

$$242^{10} \equiv 0^{10} = 0 \pmod{11}.$$

The correct reasoning is

$$242^{2560} = (2 \cdot 11^{2})^{2560} \equiv 0^{2560} = 0 \pmod{11}.$$

Equivalently, following the rubric's own factorization:

$$242^{10} \equiv (2 \cdot 11 \cdot 11)^{10} \equiv 2^{10} \cdot 11^{10} \cdot 11^{10} \equiv 2^{10} \cdot 0 \cdot 0 \equiv 0 \pmod{11},$$

so steps (4) and (5) become $0^{256} = 0$ and $242^{2560} \equiv 0 \pmod{11}$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

Jawaban:

Kesalahan ada pada langkah (3).

Persamaan di langkah (3) tidak benar karena 242 habis dibagi 11.

Perhitungan yang benar untuk langkah (3) adalah

$$242^{10} \pmod{11} = (2 \cdot 11 \cdot 11)^{10} \pmod{11}$$

$$= (2^{10} \pmod{11} \cdot 11^{10} \pmod{11} \cdot 11^{10} \pmod{11}) \pmod{11}$$

$$= (2^{10} \pmod{11} \cdot 0 \cdot 0) \pmod{11} = 0$$

Langkah (4) dan (5) perlu diperbaiki menjadi

(4) dan $0^{256} = 0$

(5) maka, $242^{2560} \pmod{11} = 0$