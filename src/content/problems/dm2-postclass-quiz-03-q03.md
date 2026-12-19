---
id: "dm2-postclass-quiz-03-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Alpha (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-alpha"
question_number: 3
question_label: "3-Alpha"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 2-3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 2-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "The system is inconsistent, so the official solution answers that no such number exists."
---

## Problem

Tentukan bilangan negatif terbesar yang memiliki sisa bagi 3 jika dibagi 4 dan memiliki sisa bagi 4 jika dibagi 14. Tunjukkan langkah penyelesaian Anda dengan menerapkan Chinese remainder theorem atau back substitution (pilih salah satu)

## Hint

Write the two remainder conditions as congruences. The moduli share the factor 2, so the Chinese remainder theorem does not apply directly. Substitute one congruence into the other and check consistency.

## Solution

The conditions are

$$x \equiv 3 \pmod{4}, \qquad x \equiv 4 \pmod{14}.$$

Since $\gcd(4,14) = 2$, the Chinese remainder theorem does not apply. A system $x \equiv a \pmod{m}$, $x \equiv b \pmod{n}$ is consistent only when $a \equiv b \pmod{\gcd(m,n)}$. Here $3 \not\equiv 4 \pmod{2}$, so the system is inconsistent.

Concretely, from $x \equiv 4 \pmod{14}$ write $x = 14t + 4$. Substituting into $x \equiv 3 \pmod{4}$:

$$14t + 4 \equiv 3 \pmod{4} \implies 14t \equiv -1 \equiv 3 \pmod{4}.$$

But $14t \equiv 2t \pmod{4}$ is always even, while 3 is odd, so $2t \equiv 3 \pmod{4}$ has no solution. Therefore no integer satisfies both conditions, so no largest negative solution exists.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Soal ini dimodelkan sebagai sistem kongruensi linear

$$\begin{aligned} x &\equiv 3 \pmod{4} \\ x &\equiv 4 \pmod{14} \end{aligned}$$

Soal ini tidak bisa diselesaikan dengan Chinese remainder theorem karena modulo dalam sistem kongruensi linear tidak relatif prima. Jadi, akan coba diselesaikan dengan back substitution.

$x \equiv 4 \pmod{14}$ bisa dinyatakan sebagai $x = 14t + 4$

Substitusi ke kongruensi linear yang pertama

$$\begin{aligned} x &\equiv 3 \pmod{4} \\ 14t + 4 &\equiv 3 \pmod{4} \\ 14t &\equiv -1 \pmod{4} \\ 14t &\equiv 3 \pmod{4} \end{aligned}$$

Kongruensi linear ini tidak memiliki solusi.

Ada 2 alternatif cara untuk membuktikan kongruensi linear tidak memiliki solusi.

Cara 1: Ubah bentuk kongruensi linear ke teorema pembagian

Kongruensi linear $14t \equiv -1 \pmod{4}$ tidak memiliki solusi karena persamaan $14t + 1 = 4k$ (untuk $t$ dan $k$ bilangan bulat) tidak konsisten. Ruas kiri bilangan ganjil, sedangkan ruas kanan bilangan genap.

Cara 2: Mencoba menemukan invers modulo

Cari invers 14 modulo 4. Nanti hasil invers akan dikalikan ke kedua ruas.

Akan tetapi, 14 tidak memiliki invers (perkalian) modulo 4. Karena FPB(14, 4) = 2

$14 = 2 \cdot 7$ dan $4 = 2^{2}$

2 tidak habis membagi 1.