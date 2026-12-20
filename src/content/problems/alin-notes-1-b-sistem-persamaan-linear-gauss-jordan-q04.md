---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 4
question_label: "Latihan 1"
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 22)"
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

Check the echelon conditions first (leading entries, their order, zero rows at the bottom), then the extra reduced condition: every pivot must be the only nonzero entry of its column.

## Solution

1. Bentuk eselon baris, tidak ebt: the leading 1s are in columns 1, 2, 3 and move right, but column 3 has the entries 2 and 3 above the leading 1.
2. Bentuk ebt: every leading 1 is the only nonzero entry of its column.
3. Bentuk ebt: the pivots sit in columns 1, 2, 4. Column 3 is not a pivot column, so its entry 4 is allowed.
4. Bukan eb ataupun ebt: the zero row stands above the nonzero row $[0\ 0\ 0\ 1]$, and the last nonzero entry of that row is 1 but it is not the first nonzero entry of its row.
5. Bentuk eselon baris, tidak ebt: the leading 1s are in columns 1 and 3, but column 3 has the entry 2 above the leading 1.
6. Bukan eb ataupun ebt: the first nonzero entry of the third row is 6, not 1.