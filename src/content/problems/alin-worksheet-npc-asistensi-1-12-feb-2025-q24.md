---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q24"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 24
question_label: "Slide 30"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Baris-baris [A b] adalah kelipatan skalar baris-baris [C d]"
  - key: "b"
    text: "[A b] dan [C d] ekuivalen baris"
  - key: "c"
    text: "[A b] dapat diperoleh dari [C d] dengan operasi baris elementer"
  - key: "d"
    text: "Bentuk eselon baris tereduksi dari [A b] dan [C d] sama"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 30)"
rubric_files: []
has_diagram: false
audit_notes:
  - "If 'ekuivalen' is read as 'same solution set' including the empty set, option b can also fail for two inconsistent systems. The solution follows the source's intended reading, under which the systems are consistent."
---

## Problem

Dua SPL Ax = b ekuivalen dengan Cx = d, maka berikut ini yang bisa SALAH adalah

Select one:

a. Baris-baris [A b] adalah kelipatan skalar baris-baris [C d]

b. [A b] dan [C d] ekuivalen baris

c. [A b] dapat diperoleh dari [C d] dengan operasi baris elementer

d. Bentuk eselon baris tereduksi dari [A b] dan [C d] sama

## Hint

Equivalent systems have the same solution set. What does that imply about their reduced augmented matrices? Then look for the option that is a much stronger claim than row equivalence.

## Solution

The answer is **a**.

If two systems are equivalent, their augmented matrices have the same reduced row echelon form, since the RREF of a consistent augmented matrix encodes its solution set. Hence b, c and d all hold: the augmented matrices are row equivalent, one is obtained from the other by elementary row operations, and their RREFs coincide.

Option a claims something stronger than row equivalence: that each row of $[A\ b]$ is a scalar multiple of a row of $[C\ d]$. This need not hold. For the two systems

$$x = 1, \quad y = 1 \qquad\text{and}\qquad x + y = 2, \quad x - y = 0,$$

both with the solution $(1,1)$, the augmented matrices

$$\left[\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 1 & 1 \end{array}\right] \qquad\text{and}\qquad \left[\begin{array}{cc|c} 1 & 1 & 2 \\ 1 & -1 & 0 \end{array}\right]$$

are row equivalent (add and subtract the rows of the second and halve), but $[1\ 0\ 1]$ is not a scalar multiple of either row of the second matrix. So a can be wrong.
