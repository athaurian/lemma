---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 12
question_label: "Contoh spl ekuivalen & solusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide's augmented matrix has third row [2 2 0 -8], but the printed third equation is 2x1 + 2x3 = -8, whose row is [2 0 2 -8]. As printed the matrix is inconsistent and not row equivalent to the displayed ebt. The problem keeps the printed data and the solution explains the discrepancy."
---

## Problem

Contoh spl ekuivalen & solusi.

(a)
$$\begin{aligned} x_1 + x_2 + 8x_3 &= 3 \\ x_1 + x_2 &= -5 \\ 2x_1 + 2x_3 &= -8 \end{aligned}$$

(b)
$$x_1 = -5, \qquad x_2 = 0, \qquad x_3 = 1$$

Matriks augmented spl (a)
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 1 & 1 & 0 & -5 \\ 2 & 2 & 0 & -8 \end{bmatrix}$$
ekuivalen baris dengan
$$\begin{bmatrix} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}$$
dalam bentuk ebt.

Tunjukkan bahwa (a) ekuivalen dengan (b), lalu jawab: bagaimana mengubah spl (dalam bentuk matriks augmented) ke spl lain yang ekuivalen baris dan dalam bentuk ebt?

## Hint

Solve (a) directly to see its solution set. Then compare the printed augmented matrix with the equations row by row, and finally reduce the matrix with elementary row operations.

## Solution

From (a): the second equation gives $x_1 + x_2 = -5$, and the first then gives $-5 + 8x_3 = 3$, so $x_3 = 1$. The third equation gives $2x_1 + 2 = -8$, so $x_1 = -5$, and then $x_2 = 0$. Thus (a) has the unique solution $(-5, 0, 1)$, which is (b).

The printed augmented matrix does not match the printed equations. Its third row $[2\ 2\ 0\ |\ -8]$ represents $2x_1 + 2x_2 = -8$, while the equation in (a) is $2x_1 + 2x_3 = -8$, whose row is $[2\ 0\ 2\ |\ -8]$. With the printed row, reduction gives
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 0 & 0 & -8 & -8 \\ 0 & 0 & -16 & -14 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 1 & 8 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 2 \end{bmatrix},$$
so the printed matrix is inconsistent and is not row equivalent to the displayed ebt.

With the corrected third row,
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 1 & 1 & 0 & -5 \\ 2 & 0 & 2 & -8 \end{bmatrix}$$
reduces as follows. Subtract row 1 from row 2 and twice row 1 from row 3:
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 0 & 0 & -8 & -8 \\ 0 & -2 & -14 & -14 \end{bmatrix}.$$
Swap rows 2 and 3, then scale:
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 0 & 1 & 7 & 7 \\ 0 & 0 & 1 & 1 \end{bmatrix}.$$
Eliminate upward:
$$\begin{bmatrix} 1 & 0 & -7 & -12 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}.$$
This is exactly the ebt on the slide.

To turn a system into an equivalent one in ebt, write its augmented matrix and apply elementary row operations until the matrix is in reduced row echelon form. Each operation (scaling a row, swapping rows, adding a multiple of one row to another) preserves the solution set, and the process is the Gauss-Jordan elimination procedure.
