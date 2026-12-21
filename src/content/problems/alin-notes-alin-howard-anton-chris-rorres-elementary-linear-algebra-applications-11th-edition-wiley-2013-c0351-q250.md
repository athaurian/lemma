---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q250"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q250.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, use the method of Example 3 to find the standard matrix for the orthogonal projection on the stated subspace of $R^{2}$. Compare your result to that in Table 3 of Section 4.9.

the $y$-axis

## Hint

The $y$-axis is the column space of $A=\begin{bmatrix} 0 \\ 1 \end{bmatrix}$. Apply $P=A(A^{T}A)^{-1}A^{T}$.

## Solution

Let $W$ be the $y$-axis, so that $W=\operatorname{col}(A)$ for

$$A=\begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

Since $A^{T}A=[1]$,

$$P=A(A^{T}A)^{-1}A^{T}=AA^{T}=\begin{bmatrix} 0 \\ 1 \end{bmatrix}\begin{bmatrix} 0 & 1 \end{bmatrix}=\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.$$

This maps $(x,y)$ to $(0,y)$, the projection on the $y$-axis, and it agrees with the entry for the $y$-axis in Table 3 of Section 4.9.
