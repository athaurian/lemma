---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 8
question_label: "Latihan: hasil kali elementer"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 27)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan

Tentukan berikut ini hasil kali elementer atau bukan

Untuk matriks $3 \times 3$

$$A = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}$$

1. $a_{11}a_{23}a_{31}$
2. $a_{12}a_{23}$
3. $a_{12}a_{23}a_{31}a_{33}$
4. $a_{12}a_{23}a_{31}$

## Hint

An elementary product of an $n \times n$ matrix uses exactly $n$ entries, one from each row and one from each column.

## Solution

1. $a_{11}a_{23}a_{31}$: **bukan**. It has three entries, but $a_{11}$ and $a_{31}$ both come from column 1 (and row 3 is not used).
2. $a_{12}a_{23}$: **bukan**. It has only two entries, and none from row 3 or column 1.
3. $a_{12}a_{23}a_{31}a_{33}$: **bukan**. A $3 \times 3$ matrix needs exactly three entries, and here $a_{33}$ repeats row 3 and column 3 with $a_{23}$ and $a_{31}$.
4. $a_{12}a_{23}a_{31}$: **ya**. The rows are $1, 2, 3$ and the columns are $2, 3, 1$, each used exactly once.
