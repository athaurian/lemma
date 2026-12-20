---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 24 / book p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Find all values of $k$ for which the given augmented matrix corresponds to a consistent linear system.

(a) $\begin{bmatrix} 3 & -4 & k \\ -6 & 8 & 5 \end{bmatrix}$

(b) $\begin{bmatrix} k & 1 & -2 \\ 4 & -1 & 2 \end{bmatrix}$

## Hint

Clear one row against the other and look at the constant left in the last column: the system is consistent only when it is zero (or when the pivot is nonzero).

## Solution

(a) Adding 2 times row 1 to row 2 gives
$$\begin{bmatrix} 3 & -4 & k \\ 0 & 0 & 5 + 2k \end{bmatrix}.$$
The second row says $0 = 5 + 2k$, so the system is consistent exactly when $k = -\frac{5}{2}$.

(b) The coefficient determinant is $-(k + 4)$. If $k \neq -4$ the system has a unique solution, and if $k = -4$ the second row is the negative of the first, so there are infinitely many solutions. Hence it is consistent for every value of $k$.