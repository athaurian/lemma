---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q106.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, use the method of Example 6 to compute the matrix $A^{10}$.

17. $A=\begin{bmatrix}0&3\\2&-1\end{bmatrix}$

## Hint

Diagonalize $A=PDP^{-1}$, then use $A^{10}=PD^{10}P^{-1}$.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=\begin{vmatrix}\lambda&-3\\-2&\lambda+1\end{vmatrix}=\lambda^2+\lambda-6=(\lambda-2)(\lambda+3),$$
so the eigenvalues are $2$ and $-3$.

For $\lambda=2$: $(A-2I)\mathbf{x}=\begin{bmatrix}-2&3\\2&-3\end{bmatrix}\mathbf{x}=0$ gives $\mathbf{v}_1=\begin{bmatrix}3\\2\end{bmatrix}$.

For $\lambda=-3$: $(A+3I)\mathbf{x}=\begin{bmatrix}3&3\\2&2\end{bmatrix}\mathbf{x}=0$ gives $\mathbf{v}_2=\begin{bmatrix}1\\-1\end{bmatrix}$.

Thus
$$P=\begin{bmatrix}3&1\\2&-1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}\tfrac15&\tfrac15\\[2pt]\tfrac25&-\tfrac35\end{bmatrix},\qquad D=\begin{bmatrix}2&0\\0&-3\end{bmatrix}.$$
Therefore
$$A^{10}=PD^{10}P^{-1}=\begin{bmatrix}3&1\\2&-1\end{bmatrix}\begin{bmatrix}2^{10}&0\\0&(-3)^{10}\end{bmatrix}\begin{bmatrix}\tfrac15&\tfrac15\\[2pt]\tfrac25&-\tfrac35\end{bmatrix}=\begin{bmatrix}3&1\\2&-1\end{bmatrix}\begin{bmatrix}1024&0\\0&59049\end{bmatrix}\begin{bmatrix}\tfrac15&\tfrac15\\[2pt]\tfrac25&-\tfrac35\end{bmatrix}=\begin{bmatrix}24234&-34815\\-23210&35839\end{bmatrix}.$$
