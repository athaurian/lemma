---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q21"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 21
question_label: "20"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 42-43)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks augmented dari suatu spl memiliki bentuk eselon baris yang tunggal.

## Hint

Compare the row echelon form with the reduced row echelon form. Which one is unique?

## Solution

**Salah** (false). Only the reduced row echelon form is unique. A row echelon form is not.

For the system

$$x - y - z = 2, \qquad x + y + z = 1, \qquad x + y - z = -1$$

with augmented matrix

$$\left[\begin{array}{ccc|c} 1 & -1 & -1 & 2 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & -1 & -1 \end{array}\right],$$

two different row echelon forms are

$$E_{1} = \left[\begin{array}{ccc|c} 1 & -1 & -1 & 2 \\ 0 & 1 & 1 & -\tfrac{1}{2} \\ 0 & 0 & 1 & 1 \end{array}\right], \qquad E_{2} = \left[\begin{array}{ccc|c} 1 & 0 & 0 & \tfrac{3}{2} \\ 0 & 1 & 1 & -\tfrac{1}{2} \\ 0 & 0 & 1 & 1 \end{array}\right].$$

Both are in row echelon form, both are row equivalent to the original augmented matrix (they share its reduced form), and $E_{1} \neq E_{2}$. The echelon form depends on the elimination steps chosen.
