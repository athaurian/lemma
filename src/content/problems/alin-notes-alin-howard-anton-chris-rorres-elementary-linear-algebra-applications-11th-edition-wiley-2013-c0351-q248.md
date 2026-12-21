---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q248"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q248.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

Find the orthogonal projection of $\mathbf{u}$ on the subspace of $R^{4}$ spanned by the vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$.

$$\mathbf{u}=(6,3,9,6), \qquad \mathbf{v}_1=(2,1,1,1), \; \mathbf{v}_2=(1,0,1,1), \; \mathbf{v}_3=(-2,-1,0,1)$$

## Hint

Use $\operatorname{proj}_{W}\mathbf{u}=A(A^{T}A)^{-1}A^{T}\mathbf{u}$ with $A=[\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3]$, since the spanning vectors are not orthogonal.

## Solution

Let $A$ be the $4\times 3$ matrix with columns $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3$ and let $\mathbf{u}=(6,3,9,6)^{T}$. Then

$$A^{T}A=\begin{bmatrix} 7 & 4 & -4 \\ 4 & 3 & -1 \\ -4 & -1 & 6 \end{bmatrix}, \qquad A^{T}\mathbf{u}=\begin{bmatrix} 30 \\ 21 \\ -9 \end{bmatrix}.$$

Solving the normal system $A^{T}A\mathbf{c}=A^{T}\mathbf{u}$ by Gauss-Jordan elimination gives

$$\mathbf{c}=\begin{bmatrix} 18/7 \\ 27/7 \\ 6/7 \end{bmatrix}.$$

Hence

$$\operatorname{proj}_{W}\mathbf{u}=A\mathbf{c}=\begin{bmatrix} 51/7 \\ 12/7 \\ 45/7 \\ 51/7 \end{bmatrix}.$$

As a check, $\mathbf{u}-\operatorname{proj}_{W}\mathbf{u}=(-9/7, 9/7, 18/7, -9/7)$ is orthogonal to each of $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$.
