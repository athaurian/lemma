---
id: "dm2-preclass-quiz-02-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 02 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-02"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice: "8"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 02_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (10.00/10.00)."
  - "Single numeric fill-in. The review prints 'The correct answer is: 8'."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Untuk menentukan sifat prima dari bilangan 487 menggunakan metode *Trial Division*, terdapat paling banyak [Blank] kali pengecekan hasil pembagian dengan bilangan prima yang perlu dilakukan.

Catatan: jawab dengan bilangan bulat

## Hint

Trial division tests only the primes up to $\sqrt{n}$. The worst case for 487 is the number of primes at most $\sqrt{487}$, before concluding that 487 is prime.

## Solution

If 487 were composite, it would have a prime factor at most $\sqrt{487} \approx 22.07$. The primes up to 22 are

$$2, 3, 5, 7, 11, 13, 17, 19,$$

which is 8 primes. In the worst case each of them is tested once, so at most 8 division checks are needed.

Indeed 487 is prime (none of the 8 primes divides it), so all 8 checks are performed before the conclusion.

## Rubric Notes

Point weight printed in the source: 10.00, attempt scored 10.00/10.00 (Question 2, state Correct).

Official correct answer (verbatim from the review): 8.

The count was re-checked with SymPy: `isprime(487)` is `True`, and exactly 8 primes are at most $\sqrt{487}$.
