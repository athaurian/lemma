---
id: "dm2-postclass-quiz-02-q14"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Z (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-z"
question_number: 2
question_label: "2Z"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Tunjukkan apakah 251 merupakan bilangan prima atau bukan. Jelaskan jawaban Anda

## Hint

A composite number $n$ has a prime factor at most $\lfloor \sqrt{n} \rfloor$, so trial division by those primes settles primality.

## Solution

Since

$$\lfloor \sqrt{251} \rfloor = \lfloor 15.84\ldots \rfloor = 15,$$

a composite 251 would have a prime factor among $2, 3, 5, 7, 11, 13$. Check each:

- $2 \nmid 251$ because 251 is odd, $3 \nmid 251$ because its digit sum is $8$, and $5 \nmid 251$ because it does not end in 0 or 5.
- $251 = 7 \cdot 35 + 6$, $251 = 11 \cdot 22 + 9$, and $251 = 13 \cdot 19 + 4$.

No prime at most 15 divides 251, hence 251 is prime. (Python check: sympy.isprime(251) agrees.)

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (the six divisibility checks are printed in two columns):

- Gunakan cara pengecekan trial division.
- Fungsi floor dari $\sqrt{251} = 15$.
- Cek apakah 251 memiliki faktor bilangan prima $\le 15$.
- Cek apakah 2, 3, 5, 7, 11, atau 13 merupakan faktor dari 251.
- 2 tidak habis membagi 251, 7 tidak habis membagi 251.
- 3 tidak habis membagi 251, 11 tidak habis membagi 251.
- 5 tidak habis membagi 251, 13 tidak habis membagi 251.
- Karena 251 tidak memiliki faktor prima yang kurang dari 15, dapat disimpulkan bahwa 251 merupakan bilangan prima.
