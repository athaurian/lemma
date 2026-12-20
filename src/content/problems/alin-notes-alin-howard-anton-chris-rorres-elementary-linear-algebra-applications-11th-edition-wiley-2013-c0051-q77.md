---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 45
question_label: "45"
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

(a) Show that if $A$, $B$, and $A+B$ are invertible matrices with the same size, then
$$A(A^{-1}+B^{-1})B(A+B)^{-1}=I$$
(b) What does the result in part (a) tell you about the matrix $A^{-1}+B^{-1}$?

## Hint

Expand $A(A^{-1}+B^{-1})B$.

## Solution

(a)
$$A(A^{-1}+B^{-1})B=AA^{-1}B+AB^{-1}B=B+A=A+B,$$
so
$$A(A^{-1}+B^{-1})B(A+B)^{-1}=(A+B)(A+B)^{-1}=I.$$

(b) It shows that $A^{-1}+B^{-1}$ is invertible, with inverse $B(A+B)^{-1}A$ (and also $A(A+B)^{-1}B$).
