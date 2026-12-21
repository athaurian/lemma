---
id: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Titik dan Proyeksi Ortogonal (Materi Ajar 4_2, Jan 2023)"
paper_slug: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1"
question_number: 2
question_label: "Latihan 2 no. 1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Salah"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/14_Materi Ajar 4_2 Hasil Kali Titik Januari 2023 (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

(Benar/Salah) hasil kali titik dua vektor hasilnya vektor lain yang sebidang.

## Hint

Recall what kind of object $\mathbf{a}\cdot\mathbf{b}$ is: a number or a vector?

## Solution

**Jawaban: Salah.**

The dot product of two vectors is a scalar (a real number), not a vector:
$$\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 = |\mathbf{a}|\,|\mathbf{b}|\cos\alpha.$$
For example, $(1, 0)\cdot(0, 1) = 0$, which is a number. Since the result is not a vector, the phrase "vektor lain yang sebidang" does not describe it, so the statement is false.
