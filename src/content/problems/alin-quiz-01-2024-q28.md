---
id: "alin-quiz-01-2024-q28"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 28
question_label: "28"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & -1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
  - key: "b"
    text: "$A = \\begin{pmatrix} 1 & -2 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
  - key: "c"
    text: "$A = \\begin{pmatrix} 1 & -2 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
  - key: "d"
    text: "$A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 22)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 22)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Options b and c are printed identically in the source."
  - "The student's attempt was marked Incorrect; the printed correct answer is recorded."
---

## Problem

Diberikan $A$ berikut ini.

$A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$

Matriks $A$ ekuivalen baris dengan $I$ dengan menerapkan dua kali operasi baris elementer:

(1) $R_{2} \leftarrow -R_{2}$

(2) $R_{1} \leftarrow R_{1} - 2R_{2}$

Berikut ini yang manakah yang merupakan invers dari $A$?

## Hint

Track the same row operations on the identity, or simply compute $A^{2}$.

## Solution

Apply the two operations to $I$, or note that $A$ is its own inverse. Indeed, writing $A = \begin{pmatrix} M & 0 \\ 0 & 1 \end{pmatrix}$ with $M = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$,

$$M^{2} = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix},$$

so $A^{2} = I$ and $A^{-1} = A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.

The same result comes from reducing $[A \mid I]$: after $R_{2} \leftarrow -R_{2}$ and $R_{1} \leftarrow R_{1} - 2R_{2}$ the right block is exactly that matrix. Note that options b and c are printed identically in the source.

The correct choice is a.

## Rubric Notes

Moodle review: Question 28, Incorrect for the student's attempt (0.00/1.00). Accepted answer: $A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.
