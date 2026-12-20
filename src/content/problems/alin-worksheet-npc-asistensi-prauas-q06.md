---
id: "alin-worksheet-npc-asistensi-prauas-q06"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 6
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\text{Row}(A) = \text{Coll}(A)$'
  - key: "b"
    text: '$\text{Row}(A) = \text{Row}(A^T)$'
  - key: "c"
    text: '$\text{Row}(A^T) = \text{Coll}(A)$'
  - key: "d"
    text: 'Semua jawaban a, b, c BISA benar'
correct_choice: "d"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 12-13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

$A$ matriks persegi, maka berikut ini pernyataan yang BISA benar adalah..

a. $\text{Row}(A) = \text{Coll}(A)$

b. $\text{Row}(A) = \text{Row}(A^T)$

c. $\text{Row}(A^T) = \text{Coll}(A)$

d. Semua jawaban a, b, c BISA benar

## Hint

*BISA benar* asks whether there exists at least one square matrix that makes the statement true. Try the identity matrix first.

## Solution

**Answer: d.** Each statement can be true for at least one square matrix:

- a: can be true. For $A = I_n$, $\text{Row}(A) = \text{Coll}(A) = \mathbb{R}^n$.
- b: can be true. For any symmetric matrix, $A^T = A$, which gives $\text{Row}(A^T) = \text{Row}(A)$.
- c: always true. Transposing turns columns into rows: $\text{Row}(A^T) = \text{Coll}(A)$ for every matrix $A$.
- d: since all of a, b and c can be true (the identity matrix makes all three true at once), the correct choice is d.

## Rubric Notes

Official answer printed on p. 13: Semua jawaban a, b, c BISA benar.
