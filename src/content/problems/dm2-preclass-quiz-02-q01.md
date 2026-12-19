---
id: "dm2-preclass-quiz-02-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 02 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-02"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "3"
  - "7"
  - "13"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 02_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (10.00/10.00, overall grade 100.00/100.00)."
  - "Three numeric fill-ins on the right-hand side of the factorization. correct_choice lists them in reading order."
  - "The example line under the exponent note is drawn as vector glyphs. Only its boxed digits 2, 5 and 11 survive in the text layer, so it is marked ILLEGIBLE."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Lengkapi faktorisasi dari bilangan 31941 berikut:

31941 = 3^[Blank] [Blank] [Blank]^2

(Catatan: `^` bermakna $a^b$)

[ILLEGIBLE: Pre-Class Quiz 02_ Attempt review.pdf, page 1 - the example line after the exponent note is drawn as vector glyphs. Only the boxed digits 2, 5, and 11 are in the text layer]

## Hint

Pull out prime factors one at a time, starting with the smallest prime. Divide 31941 repeatedly by 3 until it no longer divides evenly, then continue with 7 and 13.

## Solution

Divide 31941 by 3 until 3 no longer divides the result:

$$31941 = 3 \cdot 10647 = 3^2 \cdot 3549 = 3^3 \cdot 1183.$$

The remaining factor 1183 is not divisible by 3. Trying the next primes, $1183 = 7 \cdot 169$, and $169 = 13^2$. Hence

$$31941 = 3^3 \cdot 7 \cdot 13^2.$$

Check: $3^3 \cdot 7 \cdot 13^2 = 27 \cdot 7 \cdot 169 = 27 \cdot 1183 = 31941$.

## Rubric Notes

Point weight printed in the source: 10.00, attempt scored 10.00/10.00 (Question 1, state Correct).

Official correct answer (verbatim from the review): `31941 = 3^[3] [7] [13]^2`.

The factorization was re-checked with SymPy (`factorint(31941) = {3: 3, 7: 1, 13: 2}`).
