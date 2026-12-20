---
id: "alin-quiz-01-2017-q10"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-01-2017-kelas-ac"
question_number: 10
question_label: "III.1"
points: 15
language: "id"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Kamis 12 Oktober 2017)."
  - "The rubric's general solution has sign errors; see the Verification Note in Rubric Notes."
---

## Problem

1. [15] Carilah solusi dari SPL berikut ini menggunakan eliminasi Gauss-Jordan.

$$\begin{cases} -4x + 6y + 2z = 14 \\ 2x - 2y - 4z = -2 \\ 4x - 4y - 8z = -4 \end{cases}$$

Apakah aturan Cramer atau metode invers matriks ($x = A^{-1}b$) dapat diterapkan untuk mencari solusi SPL ini? Jelaskan alasan Anda.

## Hint

Reduce the augmented matrix to reduced row echelon form. Both Cramer's rule and $A^{-1}$ need $\det A \neq 0$, so compute the determinant of the coefficient matrix as well.

## Solution

The augmented matrix is

$$\left[\begin{array}{ccc|c} -4 & 6 & 2 & 14 \\ 2 & -2 & -4 & -2 \\ 4 & -4 & -8 & -4 \end{array}\right].$$

Gauss-Jordan elimination:

1. $R_1 \leftrightarrow R_2$
2. $R_1 \leftarrow \tfrac{1}{2}R_1$
3. $R_2 \leftarrow R_2 + 4R_1$
4. $R_3 \leftarrow R_3 - 4R_1$
5. $R_2 \leftarrow \tfrac{1}{2}R_2$
6. $R_1 \leftarrow R_1 + R_2$

This gives

$$\left[\begin{array}{ccc|c} 1 & 0 & -5 & 4 \\ 0 & 1 & -3 & 5 \\ 0 & 0 & 0 & 0 \end{array}\right],$$

that is $x - 5z = 4$ and $y - 3z = 5$. With $z = t$,

$$\boxed{x = 4 + 5t, \quad y = 5 + 3t, \quad z = t, \quad t \in \mathbb{R}}.$$

The coefficient matrix $A$ is singular, since its third row is twice its second row, so $\det A = 0$. Cramer's rule and the inverse method $x = A^{-1}b$ cannot be applied: both require $A$ to be invertible, that is $\det A \neq 0$. The system is consistent but has infinitely many solutions.

## Rubric Notes

Official solution (from the rubric, math in KaTeX). Row operations printed:

- 1) $R_1 \leftrightarrow R_2$
- 2) $R_1 \leftarrow \frac{1}{2}R_1$
- 3) $R_2 \leftarrow R_2 + 4R_1$
- 4) $R_3 \leftarrow R_3 - 4R_1$
- 5) $R_2 \leftarrow \frac{1}{2}R_2$
- 6) $R_1 \leftarrow R_1 + R_2$

Printed reduced form:

$$\begin{bmatrix} 1 & 0 & -5 & 4 \\ 0 & 1 & -3 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

Printed general solution (verbatim):

- Solusi umum: Misal $z = t$, $t \in \mathbb{R}$
- $y = -5 + 3t$
- $x = -4 + 5t$

Printed justification (verbatim): SPL tersebut tidak dapat diselesaikan dengan aturan Cramer maupun metode inverse matriks karena determinannya $= 0$. Syarat SPL dapat diselesaikan dengan kedua metode tersebut adalah memiliki inverse, dengan kata lain determinannya $\neq 0$.

[Verification Note: The printed general solution has sign errors. The printed reduced form gives $x = 4 + 5t$ and $y = 5 + 3t$, which SymPy confirms is the solution set of the original system. Substituting $x = -4 + 5t$, $y = -5 + 3t$ does not satisfy it.]

Point weight printed in the source: [15]. No per-step grading breakdown is printed.
