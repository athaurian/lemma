---
id: "alin-npc-lk-02-q26"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 9
question_label: "C3"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "B matriks elementer"
  - key: "b"
    text: "B matriks identitas"
  - key: "c"
    text: "Semua pilihan jawaban lainnya salah"
  - key: "d"
    text: "B matriks ortogonal"
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa $A$, $B$, dan C berordo nxn dan $AB = CB$ serta $A = C$, maka dapat dipastikan bahwa

a. B matriks elementer

b. B matriks identitas

c. Semua pilihan jawaban lainnya salah

d. B matriks ortogonal

## Hint

Substitute $A = C$ into $AB = CB$ and see what condition is left on $B$.

## Solution

Answer: c.

With $A = C$ the equation $AB = CB$ becomes $AB = AB$, which is true for every matrix $B$ and imposes no condition at all. So $B$ need not be elementary (a), need not be the identity (b), and need not be orthogonal (d). For example $B = 2I$ satisfies the hypotheses, is not elementary, is not $I$, and is not orthogonal (its columns have length 2). Since a, b and d are all not guaranteed, the correct choice is "all other options are wrong".
