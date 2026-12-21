---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

The set of all $2 \times 2$ matrices of the form
$$\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix}$$
with the standard matrix addition and scalar multiplication.

## Hint

Show that this set of diagonal matrices is a subspace of $M_{22}$.

## Solution

Diagonal matrices are closed under the standard operations:
$$\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix} + \begin{bmatrix} a' & 0 \\ 0 & b' \end{bmatrix} = \begin{bmatrix} a + a' & 0 \\ 0 & b + b' \end{bmatrix}, \qquad k\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix} = \begin{bmatrix} ka & 0 \\ 0 & kb \end{bmatrix},$$
and the zero matrix is diagonal. So this set is a subspace of $M_{22}$, which is a vector space, and it inherits Axioms 2-5 and 7-10. With Axioms 1 and 6 checked above, all ten axioms hold and the set is a vector space.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 9. Vector space
