---
id: "dm2-postclass-quiz-03-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Alpha (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-alpha"
question_number: 2
question_label: "2-Alpha"
points: 40
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "Parts (a) and (b) share one setup and are kept in a single entry."
---

## Problem

Tentukan bilangan bulat positif terkecil yang merupakan solusi kongruensi linear berikut. Jika kongruensi linear memiliki solusi, tunjukkan langkah penyelesaian Anda. Jika tidak ada solusi, berikan penjelasan.

a. $1875 \cdot x \equiv 20 \pmod{225}$

b. $(3x - 7) \equiv 9 \pmod{11}$

## Hint

For part (a), a congruence $ax \equiv b \pmod{m}$ is solvable exactly when $\gcd(a,m)$ divides $b$. For part (b), isolate $x$ and multiply by the inverse of its coefficient modulo 11.

## Solution

(a) Factor the numbers:

$$1875 = 3 \cdot 5^{4}, \qquad 225 = 3^{2} \cdot 5^{2}, \qquad \gcd(1875,225) = 3 \cdot 5^{2} = 75.$$

The congruence $1875x \equiv 20 \pmod{225}$ is solvable only if $75 \mid 20$. Since $75$ does not divide 20, it has no solution.

(b) Move the constant to the right:

$$3x \equiv 16 \equiv 5 \pmod{11}.$$

Since $3 \cdot 4 = 12 \equiv 1 \pmod{11}$, the inverse of 3 is 4. Multiplying both sides by 4 gives

$$x \equiv 4 \cdot 5 = 20 \equiv 9 \pmod{11}.$$

The smallest positive solution is $x = 9$. Check: $3 \cdot 9 - 7 = 20 \equiv 9 \pmod{11}$.

## Rubric Notes

Point weight printed in the source: 40 points.

Official solution, verbatim (math in KaTeX):

a. $1875 \cdot x \equiv 20 \pmod{225}$

Jawaban:

Kongruensi linear tidak memiliki solusi.

$1875 = 3 \cdot 5^{4}$ dan $225 = 3^{2} \cdot 5^{2}$

FPB(1875, 225) = $3 \cdot 5^{2}$ = 75

75 tidak habis membagi 20

b. $(3x - 7) \equiv 9 \pmod{11}$

Jawaban:

$$\begin{aligned} 3x &\equiv 16 \pmod{11} \\ 3x &\equiv 5 \pmod{11} \end{aligned}$$

Cari invers 3 modulo 11

$$3y \equiv 1 \pmod{11}$$

$y = 4$ karena $3 \cdot 4 = 12 \equiv 1 \pmod{11}$

Kalikan kedua ruas dengan 4

$$4 \cdot 3 \cdot x \equiv 4 \cdot 5 \pmod{11}$$

$$\begin{aligned} x &\equiv 20 \pmod{11} \\ x &\equiv 9 \pmod{11} \end{aligned}$$

Jadi, solusi bilangan bulat positif terkecil adalah dengan 9