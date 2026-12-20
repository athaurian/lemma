---
id: "alin-quiz-01-2023-q34"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\begin{pmatrix} -13 \\ 16 \\ -29 \end{pmatrix}$'
  - key: 'b'
    text: '$\begin{pmatrix} -2 & -2 & -1 & -13 \\ 2 & 3 & 0 & 16 \\ 3 & 3 & 1 & 19 \end{pmatrix}$'
  - key: 'c'
    text: '$\begin{pmatrix} -2 & -2 & -1 & -13 \\ 2 & 3 & 0 & 16 \\ -3 & -6 & 1 & -29 \end{pmatrix}$'
  - key: 'd'
    text: '$\begin{pmatrix} -2 & -2 & -1 \\ 2 & 3 & 0 \\ 3 & 3 & 1 \end{pmatrix}$'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 33)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 33)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan SPL sebagai berikut:

$$\begin{aligned} -2x - 2y - z &= -13 \\ 2x + 3y &= 16 \\ 3x + 3y + y &= 19 \end{aligned}$$

Terhadap matriks augmented SPL di atas dilakukan OBE: $R_{3} \leftarrow -3R_{2} + R_{3}$

a. Kolom terakhirnya adalah $\begin{pmatrix} -13 \\ 16 \\ -29 \end{pmatrix}$

b. Matriks augmentednya $\begin{pmatrix} -2 & -2 & -1 & -13 \\ 2 & 3 & 0 & 16 \\ 3 & 3 & 1 & 19 \end{pmatrix}$

c. Matriks koefisiennya $\begin{pmatrix} -2 & -2 & -1 & -13 \\ 2 & 3 & 0 & 16 \\ -3 & -6 & 1 & -29 \end{pmatrix}$

d. Matriks koefisiennya $\begin{pmatrix} -2 & -2 & -1 \\ 2 & 3 & 0 \\ 3 & 3 & 1 \end{pmatrix}$

## Hint

Apply the operation to the third row of the augmented matrix and look at its last entry.

## Solution

The augmented matrix is

$$\begin{pmatrix} -2 & -2 & -1 & -13 \\ 2 & 3 & 0 & 16 \\ 3 & 3 & 1 & 19 \end{pmatrix}.$$

The operation $R_{3} \leftarrow -3R_{2} + R_{3}$ gives

$$R_{3} = (3, 3, 1 \mid 19) - 3(2, 3, 0 \mid 16) = (-3, -6, 1 \mid -29).$$

Only the last column is described correctly by option a, namely $\begin{pmatrix} -13 \\ 16 \\ -29 \end{pmatrix}$. Option b is the matrix before the operation, and options c and d are not the coefficient matrix (c has four columns, d ignores the operation).

## Rubric Notes

Moodle review: Question 34, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Kolom terakhirnya adalah $\begin{pmatrix} -13 \\ 16 \\ -29 \end{pmatrix}$.

The third equation is printed "3x + 3y + y = 19" in the source, while the augmented row is $(3, 3, 1 \mid 19)$. The statement is kept verbatim.
