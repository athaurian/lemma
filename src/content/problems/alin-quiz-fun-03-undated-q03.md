---
id: "alin-quiz-fun-03-undated-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Jarak $u$ ke $v$ sama dengan $|v - u|$'
  - key: "b"
    text: 'Jika jarak dari $u$ ke $v$ sama dengan jarak $-v$ ke $u$, maka $u$ dan $v$ ortogonal'
  - key: "c"
    text: 'Jarak $u$ ke $v$ sama dengan nol, maka $u = v$'
  - key: "d"
    text: 'Jarak $u$ ke $v$ sama dengan $2|u| = 2|v|$ maka $u$ dan $v$ searah dan sama panjang'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 6)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Berikut ini sifat jarak antara dua vektor $u$ dan $v$, kecuali...

a. Jarak $u$ ke $v$ sama dengan $|v - u|$

b. Jika jarak dari $u$ ke $v$ sama dengan jarak $-v$ ke $u$, maka $u$ dan $v$ ortogonal

c. Jarak $u$ ke $v$ sama dengan nol, maka $u = v$

d. Jarak $u$ ke $v$ sama dengan $2|u| = 2|v|$ maka $u$ dan $v$ searah dan sama panjang

## Hint

Recall that $d(u,v) = \|u - v\|$, square each identity, and remember that direction matters, not only length.

## Solution

For any $u, v$ the distance is $d(u, v) = \|u - v\|$.

- a is true since $\|u - v\| = \|-(v - u)\| = \|v - u\|$.
- b: $d(u, v) = d(-v, u)$ means $\|u - v\| = \|u + v\|$. Squaring gives $\|u\|^2 - 2 u \cdot v + \|v\|^2 = \|u\|^2 + 2 u \cdot v + \|v\|^2$, so $u \cdot v = 0$ and the vectors are orthogonal.
- c is true since $\|u - v\| = 0$ implies $u = v$.
- d fails: for $u = (1,0)$ and $v = (-1,0)$ we get $d(u, v) = 2 = 2\|u\| = 2\|v\|$, yet $v = -u$, so the vectors have opposite directions.

Hence d is the exception.

## Rubric Notes

Official answer (verbatim): **D**.

Recall from the source: Jarak antara dua vektor $u$ dan $v$ adalah $d(u, v) = \|u - v\|$.
