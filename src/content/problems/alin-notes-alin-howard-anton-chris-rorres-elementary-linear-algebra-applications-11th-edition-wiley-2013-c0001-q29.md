---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 36 / book p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether the matrix is in row echelon form, reduced row echelon form, both, or neither.

(a) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$

(c) $\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

(d) $\begin{bmatrix} 1 & 0 & 3 & 1 \\ 0 & 1 & 2 & 4 \end{bmatrix}$

(e) $\begin{bmatrix} 1 & 2 & 0 & 3 & 0 \\ 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

(f) $\begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}$

(g) $\begin{bmatrix} 1 & -7 & 5 & 5 \\ 0 & 1 & 3 & 2 \end{bmatrix}$

## Hint

Check the four conditions in order: leading 1's, zero rows at the bottom, leading 1's moving right, and zeros above as well as below each leading 1. Only the last condition separates reduced from ordinary echelon form.

## Solution

(a) Both: this is the $3 \times 3$ identity.

(b) Both: leading 1's in columns 1 and 2, zero row at the bottom, and zeros elsewhere in those columns.

(c) Both: leading 1's in columns 2 and 3, zero row at the bottom.

(d) Both: leading 1's in columns 1 and 2, and the other entries of those columns are zero.

(e) Both: leading 1's in columns 1, 3, and 5, with zero rows at the bottom.

(f) Both: the zero matrix has no leading entries and its (only) rows are all zero.

(g) Row echelon form only: the leading 1's are fine, but the entry $-7$ above the second leading 1 must be zero for reduced form.