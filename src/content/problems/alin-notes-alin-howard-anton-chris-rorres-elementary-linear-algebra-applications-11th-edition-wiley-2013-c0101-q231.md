---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q231"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Construct a $4 \times 4$ matrix whose determinant is easy to compute using cofactor expansion but hard to evaluate using elementary row operations.

(b) Construct a $4 \times 4$ matrix whose determinant is easy to compute using elementary row operations but hard to evaluate using cofactor expansion.

## Hint

Cofactor expansion profits from zeros in a row or column, while elimination profits from unit pivots and simple integer cancellations.

## Solution

(a) Take

$$A = \begin{bmatrix} 0 & 0 & 0 & 1 \\ 1 & 2 & 3 & 4 \\ 5 & 6 & 7 & 8 \\ 9 & 10 & 11 & 12 \end{bmatrix}.$$

Cofactor expansion along the first row costs a single $3 \times 3$ determinant:

$$\det(A) = -1\begin{vmatrix} 1 & 2 & 3 \\ 5 & 6 & 7 \\ 9 & 10 & 11 \end{vmatrix}.$$

Consecutive rows of that minor differ by the constant vector $(4,4,4)$, so it vanishes at sight and $\det(A) = 0$.

Elimination cannot start immediately because of the zero pivot. It needs a row interchange first, and the eliminations that follow fill the zero entries with larger and larger integers, so it is longer and more error-prone than the expansion.

(b) Take

$$B = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 2 & 4 & 8 \\ 1 & 3 & 9 & 27 \\ 1 & 4 & 16 & 64 \end{bmatrix}.$$

Subtracting row 1 from rows 2, 3 and 4 gives

$$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 3 & 7 \\ 0 & 2 & 8 & 26 \\ 0 & 3 & 15 & 63 \end{bmatrix},$$

then $R_3 \to R_3 - 2R_2$ and $R_4 \to R_4 - 3R_2$ give

$$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 3 & 7 \\ 0 & 0 & 2 & 12 \\ 0 & 0 & 6 & 42 \end{bmatrix},$$

and $R_4 \to R_4 - 3R_3$ finishes the reduction:

$$\det(B) = (1)(1)(2)(6) = 12.$$

Cofactor expansion offers no zero row or column, so it needs four full $3 \times 3$ determinants, each with large entries. This is substantially more work.
