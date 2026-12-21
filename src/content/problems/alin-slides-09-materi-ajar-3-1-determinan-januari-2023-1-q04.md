---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 4
question_label: "Contoh 2: Minor dan kofaktor"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh 2: Minor dan kofaktor

Minor $M_{ij}$ adalah determinan matriks $A$ setelah dihapus baris ke-$i$ kolom ke-$j$.

Kofaktor $C_{ij}$ adalah $(-1)^{i+j} M_{ij}$.

$$A = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}$$

Tentukan $M_{13}$, $C_{13}$, $M_{21}$, dan $C_{21}$.

## Hint

Delete the row and the column named by the index, take the determinant of the remaining $2 \times 2$ block for the minor, then multiply by the checkerboard sign $(-1)^{i+j}$.

## Solution

For $M_{13}$, delete row 1 and column 3:
$$M_{13} = \det\begin{pmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{pmatrix} = a_{21}a_{32} - a_{22}a_{31}.$$
Since $(-1)^{1+3} = +1$,
$$C_{13} = (-1)^{1+3} M_{13} = a_{21}a_{32} - a_{22}a_{31}.$$

For $M_{21}$, delete row 2 and column 1:
$$M_{21} = \det\begin{pmatrix} a_{12} & a_{13} \\ a_{32} & a_{33} \end{pmatrix} = a_{12}a_{33} - a_{13}a_{32}.$$
Since $(-1)^{2+1} = -1$,
$$C_{21} = (-1)^{2+1} M_{21} = -(a_{12}a_{33} - a_{13}a_{32}) = -a_{12}a_{33} + a_{13}a_{32}.$$

The checkerboard pattern is $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$, which agrees with these two signs.
