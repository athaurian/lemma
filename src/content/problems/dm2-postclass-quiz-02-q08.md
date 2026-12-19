---
id: "dm2-postclass-quiz-02-q08"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Y (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-y"
question_number: 2
question_label: "2Y"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
  - "The Y sheet's header prints 'Tipe Soal: X' on every page (template typo); the variant is filed as Y from its filename and its distinct problem values."
---
## Problem

Tunjukkan apakah 283 merupakan bilangan prima atau bukan. Jelaskan jawaban Anda

## Hint

A composite number $n$ has a prime factor at most $\lfloor \sqrt{n} \rfloor$, so trial division by those primes settles primality.

## Solution

Since

$$\lfloor \sqrt{283} \rfloor = \lfloor 16.82\ldots \rfloor = 16,$$

a composite 283 would have a prime factor among $2, 3, 5, 7, 11, 13$. Check each:

- $2 \nmid 283$ because 283 is odd, $3 \nmid 283$ because its digit sum is $13$, and $5 \nmid 283$ because it does not end in 0 or 5.
- $283 = 7 \cdot 40 + 3$, $283 = 11 \cdot 25 + 8$, and $283 = 13 \cdot 21 + 10$.

No prime at most 16 divides 283, hence 283 is prime. (Python check: sympy.isprime(283) agrees.)

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (the six divisibility checks are printed in two columns):

- Gunakan cara pengecekan trial division.
- Fungsi floor dari $\sqrt{283} = 16$.
- Cek apakah 283 memiliki faktor bilangan prima yang $\le 16$.
- Cek apakah 2, 3, 5, 7, 11, atau 13 merupakan faktor dari 283.
- 2 tidak habis membagi 283, 7 tidak habis membagi 283.
- 3 tidak habis membagi 283, 11 tidak habis membagi 283.
- 5 tidak habis membagi 283, 13 tidak habis membagi 283.
- Karena 283 tidak memiliki faktor prima yang kurang dari 16, dapat disimpulkan bahwa 283 merupakan bilangan prima.
