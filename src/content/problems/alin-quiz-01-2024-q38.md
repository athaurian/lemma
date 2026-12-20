---
id: "alin-quiz-01-2024-q38"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 38
question_label: "38"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Bentuk eselon baris tereduksi dari $[A \\quad \\mathbf{b}]$ dan $[C \\quad \\mathbf{d}]$ sama"
  - key: "b"
    text: "Baris-baris $[A \\quad \\mathbf{b}]$ sama dengan baris-baris $[C \\quad \\mathbf{d}]$"
  - key: "c"
    text: "Matriks augmented $[A \\quad \\mathbf{b}]$ dan $[C \\quad \\mathbf{d}]$ ekuivalen baris"
  - key: "d"
    text: "$[A \\quad \\mathbf{b}]$ dapat diperoleh dari $[C \\quad \\mathbf{d}]$ dengan operasi baris elementer"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 31)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 31)"
has_diagram: false
has_illegible: false
---

## Problem

Dua SPL $A\mathbf{x} = \mathbf{b}$ ekuivalen dengan $C\mathbf{x} = \mathbf{d}$, maka berikut ini yang bisa SALAH adalah

## Hint

Equivalent systems share their solution set, not necessarily their rows.

## Solution

Equivalent systems have the same solution set. Their augmented matrices are therefore row equivalent (c and d hold), and since the reduced row echelon form is unique, both reduce to the same RREF (a holds).

Option b can fail: the rows themselves need not be equal. For example $x = 1$ and $2x = 2$ are equivalent, but $[1 \mid 1] \neq [2 \mid 2]$. The correct choice is b.

## Rubric Notes

Moodle review: Question 38, Correct (1.00/1.00). Accepted answer: Baris-baris $[A \quad \mathbf{b}]$ sama dengan baris-baris $[C \quad \mathbf{d}]$.
