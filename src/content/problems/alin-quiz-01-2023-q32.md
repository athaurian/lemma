---
id: "alin-quiz-01-2023-q32"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 32
question_label: "32"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'SPL1 tidak dapat diubah menjadi SPL2 dengan OBE walaupun himpunan solusinya sama'
  - key: 'b'
    text: 'SPL1 dapat diubah menjadi SPL2 dengan OBE, sehingga himpunan solusi keduanya sama'
  - key: 'c'
    text: 'SPL1 dapat diubah menjadi SPL2 dengan OBE, tetapi himpunan solusinya berbeda'
  - key: 'd'
    text: 'SPL1 tidak dapat diubah menjadi SPL2 dengan OBE dan solusi SPL 1 dan SPL 2 tidak berkaitan'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 31)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 31)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan dua SPL berikut.

Matriks augmented SPL 1

$$\begin{pmatrix} 1 & 0 & 0 & 5 \\ 5 & 1 & 0 & 26 \\ 5 & 1 & 1 & 27 \end{pmatrix}$$

Matriks augmented SPL 2

$$\begin{pmatrix} 4 & 0 & 0 & 20 \\ 5 & 1 & 1 & 27 \\ 5 & 1 & 0 & 26 \end{pmatrix}$$

Pernyataan yang tepat mengenai solusi dua SPL di atas?

a. SPL1 tidak dapat diubah menjadi SPL2 dengan OBE walaupun himpunan solusinya sama

b. SPL1 dapat diubah menjadi SPL2 dengan OBE, sehingga himpunan solusi keduanya sama

c. SPL1 dapat diubah menjadi SPL2 dengan OBE, tetapi himpunan solusinya berbeda

d. SPL1 tidak dapat diubah menjadi SPL2 dengan OBE dan solusi SPL 1 dan SPL 2 tidak berkaitan

## Hint

Find the elementary row operations that produce SPL2 from SPL1.

## Solution

Starting from SPL1:

1. Multiply the first row by $4$: $(1,0,0 \mid 5) \to (4,0,0 \mid 20)$.
2. Swap the second and third rows.

The result is exactly SPL2. Elementary row operations preserve the solution set, so the two SPLs have the same solutions: option b.

## Rubric Notes

Moodle review: Question 32, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): SPL1 dapat diubah menjadi SPL2 dengan OBE, sehingga himpunan solusi keduanya sama.
