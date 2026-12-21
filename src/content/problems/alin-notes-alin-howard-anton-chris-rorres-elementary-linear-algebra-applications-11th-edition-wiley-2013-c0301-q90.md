---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 1
question_label: "1"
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

1. $A=\begin{bmatrix}1&1\\3&2\end{bmatrix}$, $B=\begin{bmatrix}1&0\\3&-2\end{bmatrix}$

## Hint

Similar matrices share the same trace, so compute the trace of each matrix.

## Solution

If $B=P^{-1}AP$ for an invertible $P$, then
$$\text{tr}(B)=\text{tr}(P^{-1}AP)=\text{tr}((P^{-1}A)P)=\text{tr}(P(P^{-1}A))=\text{tr}(A),$$
so similar matrices have equal traces. Here
$$\text{tr}(A)=1+2=3,\qquad \text{tr}(B)=1+(-2)=-1.$$
Since $3\ne -1$, the matrices $A$ and $B$ cannot be similar. (Their determinants also differ: $\det A=-1$ and $\det B=-2$.)
