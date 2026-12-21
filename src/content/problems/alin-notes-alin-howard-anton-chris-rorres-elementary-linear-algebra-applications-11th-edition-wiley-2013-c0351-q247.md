---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q247"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q247.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

Find the orthogonal projection of $\mathbf{u}$ on the subspace of $R^{3}$ spanned by the vectors $\mathbf{v}_1$ and $\mathbf{v}_2$.

$$\mathbf{u}=(1,-6,1), \qquad \mathbf{v}_1=(-1,2,1), \; \mathbf{v}_2=(2,2,4)$$

## Hint

The spanning vectors are not orthogonal, so use $\operatorname{proj}_{W}\mathbf{u}=A(A^{T}A)^{-1}A^{T}\mathbf{u}$, where $A$ has columns $\mathbf{v}_1$ and $\mathbf{v}_2$.

## Solution

Let

$$A=\begin{bmatrix} -1 & 2 \\ 2 & 2 \\ 1 & 4 \end{bmatrix}, \qquad \mathbf{u}=\begin{bmatrix} 1 \\ -6 \\ 1 \end{bmatrix}.$$

Then

$$A^{T}A=\begin{bmatrix} 6 & 6 \\ 6 & 24 \end{bmatrix}, \qquad A^{T}\mathbf{u}=\begin{bmatrix} -12 \\ -6 \end{bmatrix}.$$

Since $\det(A^{T}A)=108$,

$$(A^{T}A)^{-1}A^{T}\mathbf{u}=\frac{1}{108}\begin{bmatrix} 24 & -6 \\ -6 & 6 \end{bmatrix}\begin{bmatrix} -12 \\ -6 \end{bmatrix}=\frac{1}{108}\begin{bmatrix} -252 \\ 36 \end{bmatrix}=\begin{bmatrix} -7/3 \\ 1/3 \end{bmatrix}.$$

Therefore

$$\operatorname{proj}_{W}\mathbf{u}=A\begin{bmatrix} -7/3 \\ 1/3 \end{bmatrix}=\begin{bmatrix} 7/3+2/3 \\ -14/3+2/3 \\ -7/3+4/3 \end{bmatrix}=\begin{bmatrix} 3 \\ -4 \\ -1 \end{bmatrix}.$$
