---
id: "alin-quiz-fun-03-undated-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: 'Panjang vektor'
  - key: "b"
    text: 'Hasil kali silang'
  - key: "c"
    text: 'Sudut antara vektor a dan b'
  - key: "d"
    text: 'Jarak antara vektor a dan b'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Berikut rumus yang dapat diturunkan dari hasil kali titik antara dua vektor, kecuali...

a. Panjang vektor

b. Hasil kali silang

c. Sudut antara vektor a dan b

d. Jarak antara vektor a dan b

## Hint

Which listed quantity returns a vector and depends on an orientation, instead of a scalar built from lengths and angles?

## Solution

The dot product of two vectors produces a scalar, and the usual quantities are built from it:

- Length (norm): $\|v\| = \sqrt{v \cdot v}$.
- Angle: $\cos \theta = \dfrac{u \cdot v}{\|u\| \|v\|}$.
- Distance: $d(u, v) = \|u - v\|$.

The cross product is not derived from the dot product. It is a separate operation that returns a vector and carries an orientation (in $R^3$ it is defined through a determinant). Hence the exception is b.

## Rubric Notes

Official answer (verbatim): **B**.

The source's diagram derives Panjang (norm), Sudut, and Jarak from $u \cdot v$ (hasil kali titik), and does not derive hasil kali silang from it.
