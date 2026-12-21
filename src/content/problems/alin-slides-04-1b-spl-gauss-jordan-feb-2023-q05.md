---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 5
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide shows the three answer categories (Bentuk eb tidak ebt, Bentuk ebt, Bukan eb ataupun ebt) as a legend. The classification below is per matrix, checked by the verification script."
---

## Problem

Latihan 1. Tentukan apakah matriks $A$ dalam bentuk eselon baris, eselon baris tereduksi, atau tidak keduanya.

1. $A = \begin{bmatrix} 1 & 0 & 2 & 4 \\ 0 & 1 & 3 & 6 \\ 0 & 0 & 1 & 0 \end{bmatrix}$

2. $A = \begin{bmatrix} 1 & 0 & 0 & 4 \\ 0 & 1 & 0 & 6 \\ 0 & 0 & 1 & 3 \end{bmatrix}$

3. $A = \begin{bmatrix} 1 & 0 & 4 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

4. $A = \begin{bmatrix} 1 & 0 & 2 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

5. $A = \begin{bmatrix} 1 & 2 & 2 & 4 \\ 0 & 0 & 1 & 6 \\ 0 & 0 & 0 & 0 \end{bmatrix}$

6. $A = \begin{bmatrix} 1 & 0 & 2 & 4 \\ 0 & 1 & 3 & 6 \\ 0 & 0 & 0 & 6 \end{bmatrix}$

## Hint

Check the row echelon conditions first. Every leading entry must be 1, the leading 1s must move right down the rows, and zero rows must sit at the bottom. Only then check the reduced condition, that every entry above a leading 1 is zero.

## Solution

1. Bentuk eb tidak ebt. The leading 1s move right and there is no zero row, but column 3 has $2$ and $3$ above its leading 1.
2. Bentuk ebt. Every leading entry is 1, they move right, and each leading column is otherwise zero.
3. Bentuk ebt. The leading 1s are in columns 1, 2 and 4. Each leading column is otherwise zero, and there is no zero row.
4. Bukan eb ataupun ebt. The zero row sits above the nonzero third row, violating the zero-row-at-the-bottom condition.
5. Bentuk eb tidak ebt. The leading 1s are in columns 1 and 3 with a zero row at the bottom, but column 3 has $2$ above its leading 1.
6. Bukan eb ataupun ebt. The third row begins with $6$, not with a leading 1.
