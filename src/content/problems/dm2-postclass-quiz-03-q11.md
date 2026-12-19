---
id: "dm2-postclass-quiz-03-q11"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Gamma (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-gamma"
question_number: 3
question_label: "3-Gamma"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 2-3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 2-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
---

## Problem

Tentukan bilangan negatif terbesar yang memiliki sisa bagi 1 jika dibagi 4 dan memiliki sisa bagi 3 jika dibagi 10. Tunjukkan langkah penyelesaian Anda dengan menerapkan Chinese remainder theorem atau back substitution (pilih salah satu)

## Hint

Write the two remainder conditions as congruences. The moduli share the factor 2, so the Chinese remainder theorem does not apply directly. Substitute one congruence into the other instead.

## Solution

The conditions are

$$x \equiv 1 \pmod{4}, \qquad x \equiv 3 \pmod{10}.$$

Since $\gcd(4,10) = 2$, the Chinese remainder theorem does not apply. From $x \equiv 3 \pmod{10}$ write $x = 10t + 3$. Substituting into $x \equiv 1 \pmod{4}$:

$$10t + 3 \equiv 1 \pmod{4} \implies 10t \equiv -2 \equiv 2 \pmod{4}.$$

Since $10 \equiv 2 \pmod{4}$, this is $2t \equiv 2 \pmod{4}$, so $t \equiv 1 \pmod{2}$, say $t = 2u + 1$. Then

$$x = 10(2u + 1) + 3 = 20u + 13,$$

that is, $x \equiv 13 \pmod{20}$. The solutions are $13, -7, -27, \ldots$, so the largest negative one is $-7$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Soal ini dimodelkan sebagai sistem kongruensi linear

$$\begin{aligned} x &\equiv 1 \pmod{4} \\ x &\equiv 3 \pmod{10} \end{aligned}$$

Soal ini tidak bisa diselesaikan dengan Chinese remainder theorem karena modulo dalam sistem kongruensi linear tidak relatif prima. Jadi, akan coba diselesaikan dengan back substitution.

$x \equiv 3 \pmod{10}$ bisa dinyatakan sebagai $x = 10t + 3$

Substitusi ke kongruensi linear yang pertama

$$\begin{aligned} x &\equiv 1 \pmod{4} \\ 10t + 3 &\equiv 1 \pmod{4} \\ 10t &\equiv -2 \pmod{4} \\ 10t &\equiv 2 \pmod{4} \end{aligned}$$

$$\begin{aligned} 5t &\equiv 1 \pmod{2} \\ t &\equiv 1 \pmod{2} \end{aligned}$$

Bisa dinyatakan sebagai $t = 2u + 1$

Substitusi balik kongruensi linear pertama

$$x = 10t + 3 = 10(2u + 1) + 3 = 20u + 13$$

Solusi kongruensi linear $x \equiv 13 \pmod{20}$

Bilangan negatif terbesar yang menjadi solusi adalah -7