---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 5
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan apakah matriks A dalam bentuk eselon baris, eselon baris tereduksi atau tidak keduanya.

1. $A = \begin{pmatrix} 1 & 0 & 2 & 4 \\ 0 & 1 & 3 & 6 \\ 0 & 0 & 1 & 0 \end{pmatrix}$

2. $A = \begin{pmatrix} 1 & 0 & 0 & 4 \\ 0 & 1 & 0 & 6 \\ 0 & 0 & 1 & 3 \end{pmatrix}$

3. $A = \begin{pmatrix} 1 & 0 & 4 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$

4. $A = \begin{pmatrix} 1 & 0 & 2 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$

5. $A = \begin{pmatrix} 1 & 2 & 2 & 4 \\ 0 & 0 & 1 & 6 \\ 0 & 0 & 0 & 0 \end{pmatrix}$

6. $A = \begin{pmatrix} 1 & 0 & 2 & 4 \\ 0 & 1 & 3 & 6 \\ 0 & 0 & 0 & 6 \end{pmatrix}$

## Hint

Check the three echelon conditions first (leading entry 1, leading entries move right, zero rows at the bottom), then the extra reduced condition: every leading 1 must be the only nonzero entry of its column.

## Solution

1. Bentuk eselon baris, tidak ebt. The leading 1s stand in columns 1, 2, 3 and move right, but column 3 contains the entries 2 and 3 above its leading 1.

2. Bentuk ebt. Every leading 1 is the only nonzero entry of its column.

3. Bentuk ebt. The leading 1s stand in columns 1, 2, 4. Column 3 is not a pivot column, so its entry 4 is allowed.

4. Bukan eb maupun ebt. The zero row stands above the nonzero row $[0\ 0\ 0\ 1]$, so the zero row is not at the bottom.

5. Bentuk eselon baris, tidak ebt. The leading 1s stand in columns 1 and 3, but column 3 contains the entry 2 above its leading 1.

6. Bukan eb maupun ebt. The first nonzero entry of the third row is 6, not 1.
