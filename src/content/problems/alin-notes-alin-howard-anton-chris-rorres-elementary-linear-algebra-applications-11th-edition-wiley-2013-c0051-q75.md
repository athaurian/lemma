---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that if $A$ is invertible and $AB=AC$, then $B=C$.

(b) Explain why part (a) and Example 3 do not contradict one another.

## Hint

Multiply by $A^{-1}$ on the left. For (b), check whether the matrix $A$ in Example 3 is invertible.

## Solution

(a) If $A$ is invertible, multiplying both sides of $AB=AC$ on the left by $A^{-1}$ gives
$$A^{-1}AB=A^{-1}AC,\quad\text{so}\quad B=C.$$

(b) The matrix $A$ in Example 3 is $\begin{bmatrix}0&1\\0&2\end{bmatrix}$, whose determinant is $0$, so it is not invertible. Part (a) only applies to invertible matrices, so there is no contradiction with the failure of cancellation for that singular $A$.
