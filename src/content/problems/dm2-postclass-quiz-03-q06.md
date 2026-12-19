---
id: "dm2-postclass-quiz-03-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Beta (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-beta"
question_number: 2
question_label: "2-Beta"
points: 40
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Beta.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Beta.pdf (p. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "Parts (a) and (b) share one setup and are kept in a single entry."
---

## Problem

Tentukan bilangan bulat positif terkecil yang merupakan solusi kongruensi linear berikut. Jika kongruensi linear memiliki solusi, tunjukkan langkah penyelesaian Anda. Jika tidak ada solusi, berikan penjelasan.

a. $2100 \cdot x \equiv 20 \pmod{144}$

b. $(5x - 12) \equiv 9 \pmod{13}$

## Hint

For part (a), a congruence $ax \equiv b \pmod{m}$ is solvable exactly when $\gcd(a,m)$ divides $b$. For part (b), isolate $x$ and multiply by the inverse of its coefficient modulo 13.

## Solution

(a) Factor the numbers:

$$2100 = 2^{2} \cdot 3 \cdot 5^{2} \cdot 7, \qquad 144 = 2^{4} \cdot 3^{2}, \qquad \gcd(2100,144) = 2^{2} \cdot 3 = 12.$$

The congruence $2100x \equiv 20 \pmod{144}$ is solvable only if $12 \mid 20$. Since $12$ does not divide 20, it has no solution.

(b) Move the constant to the right:

$$5x \equiv 21 \equiv 8 \pmod{13}.$$

Since $5 \cdot 8 = 40 \equiv 1 \pmod{13}$, the inverse of 5 is 8. Multiplying both sides by 8 gives

$$x \equiv 8 \cdot 8 = 64 \equiv 12 \pmod{13}.$$

The smallest positive solution is $x = 12$. Check: $5 \cdot 12 - 12 = 48 \equiv 9 \pmod{13}$.

## Rubric Notes

Point weight printed in the source: 40 points.

Official solution, verbatim (math in KaTeX):

a. $2100 \cdot x \equiv 20 \pmod{144}$

Jawaban:

Kongruensi linear tidak memiliki solusi.

$2100 = 2^{2} \cdot 3 \cdot 5^{2} \cdot 7$ dan $144 = 2^{4} \cdot 3^{2}$

FPB(2100, 144) = $2^{2} \cdot 3$ = 12

12 tidak habis membagi 20

b. $(5x - 12) \equiv 9 \pmod{13}$

Jawaban:

$$\begin{aligned} 5x &\equiv 21 \pmod{13} \\ 5x &\equiv 8 \pmod{13} \end{aligned}$$

Cari invers 5 modulo 13

$$5y \equiv 1 \pmod{13}$$

$y = 8$ karena $5 \cdot 8 = 40 \equiv 1 \pmod{13}$

Kalikan kedua ruas dengan 8

$$5 \cdot 8 \cdot x \equiv 8 \cdot 8 \pmod{13}$$

$$\begin{aligned} x &\equiv 64 \pmod{13} \\ x &\equiv 12 \pmod{13} \end{aligned}$$

Jadi, solusi bilangan bulat positif terkecil adalah dengan 12