---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 24 / book p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Find all values of $k$ for which the given augmented matrix corresponds to a consistent linear system.

(a) $\begin{bmatrix} 1 & k & -4 \\ 4 & 8 & 2 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & k & -1 \\ 4 & 8 & -4 \end{bmatrix}$

## Hint

Eliminate the entry below the pivot and inspect the last row: a row of the form $[0\ 0\ c]$ with $c \neq 0$ makes the system inconsistent.

## Solution

(a) Replacing row 2 by row 2 minus 4 times row 1 gives
$$\begin{bmatrix} 1 & k & -4 \\ 0 & 8 - 4k & 18 \end{bmatrix}.$$
The last row is contradictory exactly when $8 - 4k = 0$, i.e. $k = 2$. Hence the system is consistent for every $k \neq 2$.

(b) The same elimination gives
$$\begin{bmatrix} 1 & k & -1 \\ 0 & 8 - 4k & 0 \end{bmatrix}.$$
The last row is never of the form $[0\ 0\ c]$ with $c \neq 0$, so the system is consistent for every value of $k$ (unique solution when $k \neq 2$, infinitely many when $k = 2$).