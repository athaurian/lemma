---
id: "dm2-postclass-quiz-02-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe X (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-x"
question_number: 2
question_label: "2X"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Tunjukkan apakah 277 merupakan bilangan prima atau bukan. Jelaskan jawaban Anda

## Hint

A composite number $n$ has a prime factor at most $\lfloor \sqrt{n} \rfloor$, so trial division by those primes settles primality.

## Solution

Since

$$\lfloor \sqrt{277} \rfloor = \lfloor 16.64\ldots \rfloor = 16,$$

a composite 277 would have a prime factor among $2, 3, 5, 7, 11, 13$. Check each:

- $2 \nmid 277$ because 277 is odd, $3 \nmid 277$ because its digit sum is $16$, and $5 \nmid 277$ because it does not end in 0 or 5.
- $277 = 7 \cdot 39 + 4$, $277 = 11 \cdot 25 + 2$, and $277 = 13 \cdot 21 + 4$.

No prime at most 16 divides 277, hence 277 is prime. (Python check: sympy.isprime(277) agrees.)

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (the six divisibility checks are printed in two columns):

- Gunakan cara pengecekan trial division.
- Fungsi floor dari $\sqrt{277} = 16$.
- Cek apakah 277 memiliki faktor bilangan prima yang $\le 16$.
- Cek apakah 2, 3, 5, 7, 11, atau 13 merupakan faktor dari 277.
- 2 tidak habis membagi 277, 7 tidak habis membagi 277.
- 3 tidak habis membagi 277, 11 tidak habis membagi 277.
- 5 tidak habis membagi 277, 13 tidak habis membagi 277.
- Karena 277 tidak memiliki faktor prima yang kurang dari 16, dapat disimpulkan bahwa 277 merupakan bilangan prima.
