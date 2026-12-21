---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q251"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q251.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, use the method of Example 3 to find the standard matrix for the orthogonal projection on the stated subspace of $R^{3}$. Compare your result to that in Table 4 of Section 4.9.

the $xz$-plane

## Hint

The $xz$-plane is the column space of $A=[\mathbf{e}_1\ \mathbf{e}_3]$. Compute $A(A^{T}A)^{-1}A^{T}$.

## Solution

The $xz$-plane is the column space of

$$A=\begin{bmatrix} 1 & 0 \\ 0 & 0 \\ 0 & 1 \end{bmatrix}.$$

Since $A^{T}A=I_{2}$,

$$P=A(A^{T}A)^{-1}A^{T}=AA^{T}=\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

This maps $(x,y,z)$ to $(x,0,z)$, the projection on the $xz$-plane, and it agrees with Table 4 of Section 4.9.
