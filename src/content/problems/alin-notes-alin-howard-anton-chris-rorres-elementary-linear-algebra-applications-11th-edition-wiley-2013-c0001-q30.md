---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q30.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 36 / book p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether the matrix is in row echelon form, reduced row echelon form, both, or neither.

(a) $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 2 & 0 \end{bmatrix}$

(c) $\begin{bmatrix} 1 & 3 & 4 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

(d) $\begin{bmatrix} 1 & 5 & -3 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

(e) $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

(f) $\begin{bmatrix} 1 & 2 & 3 & 4 & 5 \\ 1 & 0 & 7 & 1 & 3 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

(g) $\begin{bmatrix} 1 & -2 & 0 & 1 \\ 0 & 0 & 1 & -2 \end{bmatrix}$

## Hint

Test the leading-entry conditions first. A row whose first nonzero entry is not 1, or a zero row above a nonzero row, breaks ordinary echelon form immediately.

## Solution

(a) Row echelon form only: the $2$ above the leading 1 in column 2 must be zero for reduced form.

(b) Neither: the last row has leading entry $2$, not $1$.

(c) Row echelon form only: the entries $3$ and $4$ above the leading 1 of row 2 are nonzero.

(d) Row echelon form only: the $5$ above the leading 1 of row 2 is nonzero.

(e) Neither: the zero row lies above the nonzero row $[0\ 0\ 1]$.

(f) Neither: row 2 begins with a 1 in column 1, the same column as the leading 1 of row 1.

(g) Both: leading 1's in columns 1 and 3, and those columns are otherwise zero.