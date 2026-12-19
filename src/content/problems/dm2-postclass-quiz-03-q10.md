---
id: "dm2-postclass-quiz-03-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Gamma (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-gamma"
question_number: 2
question_label: "2-Gamma"
points: 40
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "Parts (a) and (b) share one setup and are kept in a single entry."
---

## Problem

Tentukan bilangan bulat positif terkecil yang merupakan solusi kongruensi linear berikut. Jika kongruensi linear memiliki solusi, tunjukkan langkah penyelesaian Anda. Jika tidak ada solusi, berikan penjelasan.

a. $1024 \cdot x \equiv 20 \pmod{240}$

b. $(7x - 5) \equiv 10 \pmod{11}$

## Hint

For part (a), a congruence $ax \equiv b \pmod{m}$ is solvable exactly when $\gcd(a,m)$ divides $b$. For part (b), isolate $x$ and multiply by the inverse of its coefficient modulo 11.

## Solution

(a) Factor the numbers:

$$1024 = 2^{10}, \qquad 240 = 2^{4} \cdot 3 \cdot 5, \qquad \gcd(1024,240) = 2^{4} = 16.$$

The congruence $1024x \equiv 20 \pmod{240}$ is solvable only if $16 \mid 20$. Since $16$ does not divide 20, it has no solution.

(b) Move the constant to the right:

$$7x \equiv 15 \equiv 4 \pmod{11}.$$

Since $7 \cdot 8 = 56 \equiv 1 \pmod{11}$, the inverse of 7 is 8. Multiplying both sides by 8 gives

$$x \equiv 8 \cdot 4 = 32 \equiv 10 \pmod{11}.$$

The smallest positive solution is $x = 10$. Check: $7 \cdot 10 - 5 = 65 \equiv 10 \pmod{11}$.

## Rubric Notes

Point weight printed in the source: 40 points.

Official solution, verbatim (math in KaTeX):

a. $1024 \cdot x \equiv 20 \pmod{240}$

Jawaban:

Kongruensi linear tidak memiliki solusi.

$1024 = 2^{12}$ dan $240 = 2^{4} \cdot 3 \cdot 5$

FPB(1024, 240) = $2^{4}$ = 16

16 tidak habis membagi 20

b. $(7x - 5) \equiv 10 \pmod{11}$

Jawaban:

$$\begin{aligned} 7x &\equiv 15 \pmod{11} \\ 7x &\equiv 4 \pmod{11} \end{aligned}$$

Cari invers 7 modulo 11

$$7y \equiv 1 \pmod{11}$$

$y = 8$ karena $7 \cdot 8 = 56 \equiv 1 \pmod{11}$

Kalikan kedua ruas dengan 8

$$7 \cdot 8 \cdot x \equiv 4 \cdot 8 \pmod{11}$$

$$\begin{aligned} x &\equiv 32 \pmod{11} \\ x &\equiv 10 \pmod{11} \end{aligned}$$

Jadi, solusi bilangan bulat positif terkecil adalah dengan 10

[Verification Note: the official line $1024 = 2^{12}$ is wrong: $2^{10} = 1024$. The gcd and the conclusion are unaffected, since $240 = 2^{4} \cdot 15$ and $\gcd(1024,240) = 16$ either way.]