---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 11
question_label: "Contoh 24"
points: null
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 34-35)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints b2 = 3r - 3s and a second \"b4 = s\". The correct values are b2 = 4r - 3s and b5 = s, as checked with SymPy. The explanation is in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 24:

Sistem linear berikut:

$$\begin{aligned}x_1-2x_2&=b_1\\x_1-x_2&=b_2\\x_1+x_2&=b_3\\x_1+2x_2&=b_4\\x_1+3x_2&=b_5\end{aligned}$$

merupakan spl overdetermined, bisa konsisten atau tidak konsisten tergantung pada nilai $b_1$, $b_2$, $b_3$, $b_4$ dan $b_5$. Solusi SPL dapat ditentukan dengan menerapkan metode Eliminasi Gauss-Jordan.

Tentukan syarat agar sistem konsisten, lalu tentukan solusi umumnya.

## Hint

Write the augmented matrix and eliminate $x_1$ and $x_2$ from the first two columns. The system is consistent exactly when the remaining rows have a zero right-hand side.

## Solution

The augmented matrix is

$$\left[\begin{array}{cc|c}1&-2&b_1\\1&-1&b_2\\1&1&b_3\\1&2&b_4\\1&3&b_5\end{array}\right].$$

Subtract row $1$ from rows $2$ to $5$:

$$\left[\begin{array}{cc|c}1&-2&b_1\\0&1&b_2-b_1\\0&3&b_3-b_1\\0&4&b_4-b_1\\0&5&b_5-b_1\end{array}\right].$$

Then add $2$ times row $2$ to row $1$, and clear column $2$ below row $2$:

$$\left[\begin{array}{cc|c}1&0&2b_2-b_1\\0&1&b_2-b_1\\0&0&b_3-3b_2+2b_1\\0&0&b_4-4b_2+3b_1\\0&0&b_5-5b_2+4b_1\end{array}\right].$$

The system is consistent exactly when the last three right-hand sides vanish:

$$2b_1-3b_2+b_3=0,\qquad 3b_1-4b_2+b_4=0,\qquad 4b_1-5b_2+b_5=0.$$

Solving these conditions with $b_4=r$ and $b_5=s$ gives

$$b_1=5r-4s,\qquad b_2=4r-3s,\qquad b_3=2r-s.$$

Then the solution of the original system is

$$x_2=b_2-b_1=(4r-3s)-(5r-4s)=-r+s,\qquad x_1=2b_2-b_1=2(4r-3s)-(5r-4s)=3r-2s.$$

Verification note: the slide prints $b_2=3r-3s$ and a second "$b_4=s$". Substituting the printed values gives $2b_1-3b_2+b_3=3r$, $3b_1-4b_2+b_4=4r$, and $4b_1-5b_2+b_5=5r$, which are not zero, so the printed parametrization has a typo. The correct values are $b_2=4r-3s$ and $b_5=s$.
