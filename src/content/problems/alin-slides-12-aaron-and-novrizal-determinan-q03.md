---
id: "alin-slides-12-aaron-and-novrizal-determinan-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Menghitung Determinan (12, Aaron & Novrizal)"
paper_slug: "alin-slides-12-aaron-and-novrizal-determinan"
question_number: 3
question_label: "D"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-12-aaron-and-novrizal-determinan-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/12_Aaron and Novrizal Determinan.pptx (slides 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The task line 'Hitung determinan matriks berikut secara manual & kalkulator' is printed once on slide 2 and governs the worked examples on slides 2-5."
  - "The handwritten row-operation bookkeeping on slides 4-5 skips one row swap and carries sign slips, though the printed answer -226 is correct. The solution records a corrected reduction that reaches the same answer."
---

## Problem

Hitung determinan matriks berikut secara manual & kalkulator.

$$D = \begin{pmatrix} 2 & 5 & 3 & 3 \\ 0 & 0 & 2 & 4 \\ 8 & 5 & 6 & 8 \\ 1 & 2 & 3 & 1 \end{pmatrix}$$

Dengan metode OBE:

1. eliminasi Gauss-Jordan
2. matriks segitiga
3. hitung determinannya

## Hint

Use elementary row operations to reach an upper-triangular matrix, then multiply the diagonal entries. A row replacement leaves the determinant unchanged, but every row swap flips its sign.

## Solution

A row replacement $R_i \leftarrow R_i + kR_j$ does not change the determinant, while a row swap multiplies it by $-1$. Reducing $D$ to upper-triangular form:

First swap $R_1 \leftrightarrow R_4$:

$$\begin{pmatrix} 1 & 2 & 3 & 1 \\ 0 & 0 & 2 & 4 \\ 8 & 5 & 6 & 8 \\ 2 & 5 & 3 & 3 \end{pmatrix}$$

Then replace $R_3 \leftarrow R_3 - 8R_1$ and $R_4 \leftarrow R_4 - 2R_1$:

$$\begin{pmatrix} 1 & 2 & 3 & 1 \\ 0 & 0 & 2 & 4 \\ 0 & -11 & -18 & 0 \\ 0 & 1 & -3 & 1 \end{pmatrix}$$

Swap $R_2 \leftrightarrow R_4$, a second sign change:

$$\begin{pmatrix} 1 & 2 & 3 & 1 \\ 0 & 1 & -3 & 1 \\ 0 & -11 & -18 & 0 \\ 0 & 0 & 2 & 4 \end{pmatrix}$$

Replace $R_3 \leftarrow R_3 + 11R_2$:

$$\begin{pmatrix} 1 & 2 & 3 & 1 \\ 0 & 1 & -3 & 1 \\ 0 & 0 & -51 & 11 \\ 0 & 0 & 2 & 4 \end{pmatrix}$$

Replace $R_4 \leftarrow R_4 + \frac{2}{51}R_3$:

$$\begin{pmatrix} 1 & 2 & 3 & 1 \\ 0 & 1 & -3 & 1 \\ 0 & 0 & -51 & 11 \\ 0 & 0 & 0 & \frac{226}{51} \end{pmatrix}$$

The matrix is upper triangular, so its determinant is the product of the diagonal entries. The two row swaps cancel their sign changes, since $(-1)^2 = 1$:

$$\det D = (-1)^2 \cdot 1 \cdot 1 \cdot (-51) \cdot \frac{226}{51} = -226.$$

The calculator returns $-226$ as well.
