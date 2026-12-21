---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, show that $A$ and $B$ are not similar matrices.

2. $A=\begin{bmatrix}4&-1\\2&4\end{bmatrix}$, $B=\begin{bmatrix}4&1\\2&4\end{bmatrix}$

## Hint

Similar matrices have equal determinants, so compare $\det A$ and $\det B$.

## Solution

Similar matrices have the same determinant, since
$$\det(P^{-1}AP)=\det(P^{-1})\det(A)\det(P)=\det(A).$$
Here
$$\det A=4\cdot 4-(-1)\cdot 2=18,\qquad \det B=4\cdot 4-1\cdot 2=14.$$
Since $18\ne 14$, the matrices $A$ and $B$ are not similar. (Their traces agree, both equal to $8$, which shows that one invariant alone is not always enough.)
