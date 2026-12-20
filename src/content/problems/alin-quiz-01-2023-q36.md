---
id: "alin-quiz-01-2023-q36"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$R_{1} \leftarrow \frac{1}{2}R_{1}$, $R_{3} \leftarrow R_{3} - R_{2}$, $R_{2} \leftarrow R_{2} - 5R_{1}$'
  - key: 'b'
    text: '$R_{2} \leftarrow R_{3}$, $R_{3} \leftarrow R_{3} - \frac{2}{5}R_{1}$, $R_{1} \leftarrow \frac{1}{2}R_{1}$'
  - key: 'c'
    text: '$R_{3} \leftarrow R_{3} - R_{2}$, $R_{2} \leftarrow R_{2} - 5R_{1}$, $R_{1} \leftarrow \frac{1}{2}R_{1}$'
  - key: 'd'
    text: '$R_{2} \leftarrow R_{2} - 5R_{1}$, $R_{3} \leftarrow R_{3} - R_{2}$, $R_{1} \leftarrow \frac{1}{2}R_{1}$'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 35)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 35)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan SPL berikut.

$$\begin{aligned} 2x &= 10 \\ 5x + y &= 26 \\ 5x + y + z &= 27 \end{aligned}$$

Manakah prosedur OBE yang paling tepat untuk menghasilkan bentuk EBT dari SPL tersebut?

a. $R_{1} \leftarrow \frac{1}{2}R_{1}$, $R_{3} \leftarrow R_{3} - R_{2}$, $R_{2} \leftarrow R_{2} - 5R_{1}$

b. $R_{2} \leftarrow R_{3}$, $R_{3} \leftarrow R_{3} - \frac{2}{5}R_{1}$, $R_{1} \leftarrow \frac{1}{2}R_{1}$

c. $R_{3} \leftarrow R_{3} - R_{2}$, $R_{2} \leftarrow R_{2} - 5R_{1}$, $R_{1} \leftarrow \frac{1}{2}R_{1}$

d. $R_{2} \leftarrow R_{2} - 5R_{1}$, $R_{3} \leftarrow R_{3} - R_{2}$, $R_{1} \leftarrow \frac{1}{2}R_{1}$

## Hint

Apply the operations to the augmented matrix $\begin{pmatrix} 2 & 0 & 0 & 10 \\ 5 & 1 & 0 & 26 \\ 5 & 1 & 1 & 27 \end{pmatrix}$ and see which sequence produces the identity.

## Solution

The augmented matrix is

$$\begin{pmatrix} 2 & 0 & 0 & 10 \\ 5 & 1 & 0 & 26 \\ 5 & 1 & 1 & 27 \end{pmatrix}.$$

With procedure a:

- $R_{1} \leftarrow \frac{1}{2}R_{1}$ gives $(1, 0, 0 \mid 5)$.
- $R_{3} \leftarrow R_{3} - R_{2}$ gives $(0, 0, 1 \mid 1)$.
- $R_{2} \leftarrow R_{2} - 5R_{1}$ gives $(0, 1, 0 \mid 1)$.

The result is the identity matrix, so a is correct. Procedure b is not valid (after $R_{2} \leftarrow R_{3}$ the second row no longer starts with $5$, so subtracting $\frac{2}{5}R_{1}$ does not clear it).

## Rubric Notes

Moodle review: Question 36, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $R_{1} \leftarrow \frac{1}{2}R_{1}$, $R_{3} \leftarrow R_{3} - R_{2}$, $R_{2} \leftarrow R_{2} - 5R_{1}$.
