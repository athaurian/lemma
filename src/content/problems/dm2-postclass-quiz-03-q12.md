---
id: "dm2-postclass-quiz-03-q12"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Gamma (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-gamma"
question_number: 4
question_label: "4-Gamma"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 3-4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 3-4)"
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

Soal: $286^{1800} \pmod{13}$

Penyelesaian

(1) $286^{1800} \pmod{13} = 286^{150 \cdot 12} \pmod{13}$

(2) $286^{150 \cdot 12} \pmod{13} = (286^{12})^{150} \pmod{13}$

(3) Karena $286^{12} \pmod{13} = 1$

(4) dan $1^{150} = 1$

(5) maka, $286^{1800} \pmod{13} = 1$

## Hint

Fermat's little theorem requires the base to be nonzero modulo the prime. Check whether 13 divides 286 before applying it.

## Solution

Fermat's little theorem says $a^{p-1} \equiv 1 \pmod{p}$ when $p$ is prime and $p \nmid a$. It does not apply here with $a = 286$, because

$$286 = 22 \cdot 13,$$

so $286 \equiv 0 \pmod{13}$. Step (3) claims $286^{12} \equiv 1 \pmod{13}$, but in fact

$$286^{12} \equiv 0^{12} = 0 \pmod{13}.$$

The correct reasoning is

$$286^{1800} = (22 \cdot 13)^{1800} \equiv 0^{1800} = 0 \pmod{13}.$$

Equivalently, following the rubric's own factorization:

$$286^{12} \equiv (22 \cdot 13)^{12} \equiv 22^{12} \cdot 13^{12} \equiv 22^{12} \cdot 0 \equiv 0 \pmod{13},$$

so steps (4) and (5) become $0^{150} = 0$ and $286^{1800} \equiv 0 \pmod{13}$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

Jawaban:

Kesalahan ada pada langkah (3).

Persamaan di langkah (3) tidak benar karena 286 habis dibagi 13.

Perhitungan yang benar untuk langkah (3) adalah

$$286^{12} \pmod{13} = (22 \cdot 13)^{12} \pmod{13}$$

$$= (22^{12} \pmod{13} \cdot 13^{12} \pmod{13}) \pmod{13}$$

$$= (22^{12} \pmod{13} \cdot 0) \pmod{13} = 0$$

Langkah (4) dan (5) perlu diperbaiki menjadi

(4) dan $0^{150} = 0$

(5) maka, $286^{1800} \pmod{13} = 0$