---
id: "alin-quiz-02-2017-q03"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 3
question_label: "I.3"
points: 3
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - '\begin{bmatrix} 8 & 3 & 0 \\ 0 & 0 & 6 \end{bmatrix}'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

3. [3] Matriks standar untuk $T : \mathbb{R}^3 \to \mathbb{R}^2$ dengan $T : \begin{pmatrix} u_1 \\ u_2 \\ u_3 \end{pmatrix} \mapsto \begin{pmatrix} 8u_1 + 3u_2 \\ 6u_3 \end{pmatrix}$ adalah [Blank].

## Hint

The $k$-th column of the standard matrix is the image of the $k$-th standard basis vector.

## Solution

Evaluate $T$ on the standard basis of $\mathbb{R}^3$:

$$T\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} 8 \\ 0 \end{pmatrix}, \quad T\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 3 \\ 0 \end{pmatrix}, \quad T\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 6 \end{pmatrix}.$$

These vectors are the columns of the standard matrix:

$$[T] = \begin{bmatrix} 8 & 3 & 0 \\ 0 & 0 & 6 \end{bmatrix}.$$

## Rubric Notes

Printed derivation (verbatim from the rubric, math in KaTeX):

- Kolom-kolom matriks standar adalah hasil transformasi basis standard $\mathbb{R}^3$
- $T\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} 8 \\ 0 \end{pmatrix}$, $T\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 3 \\ 0 \end{pmatrix}$, $T\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 6 \end{pmatrix}$
- $\therefore [T] = \begin{bmatrix} 8 & 3 & 0 \\ 0 & 0 & 6 \end{bmatrix}$

Point weight printed in the source: [3]. Re-checked with SymPy: the columns above form $[T]$ as printed.
