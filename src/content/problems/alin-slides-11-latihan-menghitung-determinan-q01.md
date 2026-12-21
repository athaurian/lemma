---
id: "alin-slides-11-latihan-menghitung-determinan-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Latihan Menghitung Determinan (11)"
paper_slug: "alin-slides-11-latihan-menghitung-determinan"
question_number: 1
question_label: "A-D"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-11-latihan-menghitung-determinan-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/11_Latihan menghitung determinan.pptx (slide 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights. Those fields are Unknown or null."
  - "The four matrices are embedded as images in the slide and were transcribed from the deck's media files."
---

## Problem

Hitunglah determinan matriks berikut

Secara manual dan dengan kalkulator

$$A = \begin{pmatrix} 1 & 4 \\ -1 & 2 \\ 1 & 8 \end{pmatrix}$$

$$B = \begin{pmatrix} 2 & 4 \\ -1 & -1 \end{pmatrix}$$

$$C = \begin{pmatrix} 0 & 1 & 1 \\ 2 & 5 & -1 \\ 2 & 2 & 0 \end{pmatrix}$$

$$D = \begin{bmatrix} 2 & 5 & 3 & 3 \\ 0 & 0 & 2 & 4 \\ 8 & 5 & 6 & 8 \\ 1 & 2 & 3 & 1 \end{bmatrix}$$

## Hint

A determinant exists only for square matrices. Use $ad - bc$ for $2 \times 2$, Sarrus' rule or cofactor expansion for $3 \times 3$, and for $4 \times 4$ expand along the row or column with the most zeros.

## Solution

**A.** $A$ is $3 \times 2$, not square, so $\det A$ is undefined. Both a manual expansion and a calculator have nothing to evaluate.

**B.** For a $2 \times 2$ matrix, $\det B = ad - bc$:

$$\det B = (2)(-1) - (4)(-1) = -2 + 4 = 2$$

**C.** Expand along the first row:

$$\det C = 0\begin{vmatrix} 5 & -1 \\ 2 & 0 \end{vmatrix} - 1\begin{vmatrix} 2 & -1 \\ 2 & 0 \end{vmatrix} + 1\begin{vmatrix} 2 & 5 \\ 2 & 2 \end{vmatrix} = 0(2) - 1(2) + 1(-6) = -8$$

Sarrus' rule agrees:

$$(0)(5)(0) + (1)(-1)(2) + (1)(2)(2) - (1)(5)(2) - (0)(-1)(2) - (1)(2)(0) = (0 - 2 + 4) - (10 + 0 + 0) = -8$$

**D.** The second row $(0, 0, 2, 4)$ has two zeros, which makes it the cheapest row to expand along. The signs alternate, and the nonzero entries are in positions $(2,3)$ and $(2,4)$:

$$\det D = 2(-1)^{2+3}\begin{vmatrix} 2 & 5 & 3 \\ 8 & 5 & 8 \\ 1 & 2 & 1 \end{vmatrix} + 4(-1)^{2+4}\begin{vmatrix} 2 & 5 & 3 \\ 8 & 5 & 6 \\ 1 & 2 & 3 \end{vmatrix}$$

The two $3 \times 3$ minors evaluate to $11$ and $-51$, so

$$\det D = 2(-11) + 4(-51) = -22 - 204 = -226$$

**Calculator check.** $\det B = 2$, $\det C = -8$, and $\det D = -226$ agree with the manual values, while $A$ has no determinant.
