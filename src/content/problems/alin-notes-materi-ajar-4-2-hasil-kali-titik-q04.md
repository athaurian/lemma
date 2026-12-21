---
id: "alin-notes-materi-ajar-4-2-hasil-kali-titik-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.2 Hasil Kali Titik"
paper_slug: "alin-notes-materi-ajar-4-2-hasil-kali-titik"
question_number: 4
question_label: "Latihan 2 no. 3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "$0$"
  - key: "b"
    text: "$30$"
  - key: "c"
    text: "$(5, 6)$"
  - key: "d"
    text: "$1$"
  - key: "e"
    text: "$(6, 5)$"
correct_choice: "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-2-hasil-kali-titik-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_2 Hasil Kali Titik.pdf (p. 9)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Perhatikan gambar berikut.

![Vektor a mendatar berujung di (5, 0) dan vektor b tegak berujung di (0, 6), keduanya berpangkal di titik asal dan saling tegak lurus.](/diagrams/alin-notes-materi-ajar-4-2-hasil-kali-titik-q04-fig1.svg)

Maka $\mathbf{a}\cdot\mathbf{b}$ adalah

a. $0$  c. $(5, 6)$  e. $(6, 5)$

b. $30$  d. $1$

## Hint

Read the components off the figure, $\mathbf{a} = (5, 0)$ and $\mathbf{b} = (0, 6)$, then use $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2$.

## Solution

From the figure $\mathbf{a} = (5, 0)$ and $\mathbf{b} = (0, 6)$, so
$$\mathbf{a}\cdot\mathbf{b} = 5\cdot 0 + 0\cdot 6 = 0.$$
Equivalently, the vectors are perpendicular, so $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos 90^\circ = 0$.

**Jawaban: a.**
