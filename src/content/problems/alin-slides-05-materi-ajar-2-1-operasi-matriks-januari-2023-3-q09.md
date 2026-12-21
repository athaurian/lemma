---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 9
question_label: "Latihan 3 (lanjutan): AB, AC, BD, CD, DB"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 3: perkalian matriks (lanjutan)

Tentukan hasil kalinya jika terdefinisi.

$$A = \begin{pmatrix} 2 & 3 & 4 & 5 \\ 4 & 7 & 9 & 0 \\ 2 & 3 & 5 & 6 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ -9 & 0 \\ 8 & 0 \\ 5 & 6 \end{pmatrix}$$

$$C = \begin{pmatrix} 7 & -11 & 4 \\ 3 & 5 & -6 \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 8 & 9 & 5 & 6 \\ 2 & 5 & 6 & -9 & 0 \\ 0 & -4 & 7 & 8 & 9 \end{pmatrix}$$

1. $AB = \ldots$
2. $AC = \ldots$
3. $BD = \ldots$
4. $CD = \ldots$
5. $DB = \ldots$

## Hint

Write down the order of each matrix first. A product is defined only when the left factor has as many columns as the right factor has rows.

## Solution

The orders are:

| Matrix | Order |
| --- | --- |
| $A$ | $3 \times 4$ |
| $B$ | $4 \times 2$ |
| $C$ | $2 \times 3$ |
| $D$ | $3 \times 5$ |

**1. $AB$** is defined ($4 = 4$) and is $3 \times 2$:

$$AB = \begin{pmatrix} 2 \cdot 1 + 3 \cdot (-9) + 4 \cdot 8 + 5 \cdot 5 & 2 \cdot 2 + 3 \cdot 0 + 4 \cdot 0 + 5 \cdot 6 \\ 4 \cdot 1 + 7 \cdot (-9) + 9 \cdot 8 + 0 \cdot 5 & 4 \cdot 2 + 7 \cdot 0 + 9 \cdot 0 + 0 \cdot 6 \\ 2 \cdot 1 + 3 \cdot (-9) + 5 \cdot 8 + 6 \cdot 5 & 2 \cdot 2 + 3 \cdot 0 + 5 \cdot 0 + 6 \cdot 6 \end{pmatrix} = \begin{pmatrix} 32 & 34 \\ 13 & 8 \\ 45 & 40 \end{pmatrix}$$

**2. $AC$** is not defined: $A$ has $4$ columns while $C$ has $2$ rows.

**3. $BD$** is not defined: $B$ has $2$ columns while $D$ has $3$ rows.

**4. $CD$** is defined ($3 = 3$) and is $2 \times 5$:

$$CD = \begin{pmatrix} 7 \cdot 1 - 11 \cdot 2 + 4 \cdot 0 & 7 \cdot 8 - 11 \cdot 5 + 4 \cdot (-4) & 7 \cdot 9 - 11 \cdot 6 + 4 \cdot 7 & 7 \cdot 5 - 11 \cdot (-9) + 4 \cdot 8 & 7 \cdot 6 - 11 \cdot 0 + 4 \cdot 9 \\ 3 \cdot 1 + 5 \cdot 2 - 6 \cdot 0 & 3 \cdot 8 + 5 \cdot 5 - 6 \cdot (-4) & 3 \cdot 9 + 5 \cdot 6 - 6 \cdot 7 & 3 \cdot 5 + 5 \cdot (-9) - 6 \cdot 8 & 3 \cdot 6 + 5 \cdot 0 - 6 \cdot 9 \end{pmatrix}$$

$$CD = \begin{pmatrix} -15 & -15 & 25 & 166 & 78 \\ 13 & 73 & 15 & -78 & -36 \end{pmatrix}$$

**5. $DB$** is not defined: $D$ has $5$ columns while $B$ has $4$ rows.
