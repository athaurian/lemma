---
id: "dm2-postclass-quiz-03-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Alpha (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-alpha"
question_number: 4
question_label: "4-Alpha"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 3-4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 3-4)"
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

Soal: $385^{1080} \pmod{7}$

Penyelesaian

(1) $385^{1080} \pmod{7} = 385^{180 \cdot 6} \pmod{7}$

(2) $385^{180 \cdot 6} \pmod{7} = (385^{6})^{180} \pmod{7}$

(3) Karena $385^{6} \pmod{7} = 1$

(4) dan $1^{180} = 1$

(5) maka, $385^{1080} \pmod{7} = 1$

## Hint

Fermat's little theorem requires the base to be nonzero modulo the prime. Check whether 7 divides 385 before applying it.

## Solution

Fermat's little theorem says $a^{p-1} \equiv 1 \pmod{p}$ when $p$ is prime and $p \nmid a$. It does not apply here with $a = 385$, because

$$385 = 5 \cdot 7 \cdot 11 = 7 \cdot 55,$$

so $385 \equiv 0 \pmod{7}$. Step (3) claims $385^{6} \equiv 1 \pmod{7}$, but in fact

$$385^{6} \equiv 0^{6} = 0 \pmod{7}.$$

The correct reasoning is

$$385^{1080} = (7 \cdot 55)^{1080} \equiv 0^{1080} = 0 \pmod{7}.$$

Equivalently, following the rubric's own factorization:

$$385^{6} \equiv (7 \cdot 55)^{6} \equiv 7^{6} \cdot 55^{6} \equiv 0 \cdot 55^{6} \equiv 0 \pmod{7},$$

so steps (4) and (5) become $0^{180} = 0$ and $385^{1080} \equiv 0 \pmod{7}$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

Jawaban:

Kesalahan ada pada langkah (3).

Persamaan di langkah (3) tidak benar karena 385 habis dibagi 7.

Perhitungan yang benar untuk langkah (3) adalah

$$385^{6} \pmod{7} = (7 \cdot 55)^{6} \pmod{7}$$

$$= (7^{6} \pmod{7} \cdot 55^{6} \pmod{7}) \pmod{7}$$

$$= (0 \cdot (55^{6} \pmod{7})) \pmod{7} = 0$$

Langkah (4) dan (5) perlu diperbaiki menjadi

(4) dan $0^{180} = 0$

(5) maka, $385^{1080} \pmod{7} = 0$