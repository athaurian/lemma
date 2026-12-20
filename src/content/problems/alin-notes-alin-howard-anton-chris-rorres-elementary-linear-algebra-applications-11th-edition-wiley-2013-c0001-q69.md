---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 39 / book p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Describe all possible reduced row echelon forms of

(a) $\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$

(b) $\begin{bmatrix} a & b & c & d \\ e & f & g & h \\ i & j & k & l \\ m & n & p & q \end{bmatrix}$

## Hint

Classify by the number and positions of the leading 1's. Once the pivot columns are chosen, the leading 1's occupy the first rows in order, and the remaining entries of non-pivot columns are arbitrary above the pivots and zero below them.

## Solution

Every reduced row echelon form is determined by its pivot columns.

(a) For a $3 \times 3$ matrix there are these cases:

- rank 3: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
- rank 2, pivot columns $\{1,2\}$: $\begin{bmatrix} 1 & 0 & \ast \\ 0 & 1 & \ast \\ 0 & 0 & 0 \end{bmatrix}$, $\{1,3\}$: $\begin{bmatrix} 1 & \ast & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$, $\{2,3\}$: $\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$
- rank 1: $\begin{bmatrix} 1 & \ast & \ast \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 & \ast \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$
- rank 0: the zero matrix

Here $\ast$ denotes an arbitrary real number.

(b) For a $4 \times 4$ matrix, choose the pivot columns (any subset of $\{1,2,3,4\}$) and then:

- The $r$ leading 1's, where $r$ is the number of pivot columns, occupy rows $1, \dots, r$ in the pivot columns, in increasing column order.
- Rows $r+1, \dots, 4$ are zero.
- In each non-pivot column, entries are arbitrary in the pivot rows and zero in the zero rows.

For example, with pivot columns $\{1,3\}$:
$$\begin{bmatrix} 1 & \ast & 0 & \ast \\ 0 & 0 & 1 & \ast \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
There are $\binom{4}{0} + \binom{4}{1} + \binom{4}{2} + \binom{4}{3} + \binom{4}{4} = 16$ pivot-column patterns in all.