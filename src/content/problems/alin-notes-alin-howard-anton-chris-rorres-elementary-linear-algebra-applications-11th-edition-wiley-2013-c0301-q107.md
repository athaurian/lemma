---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q107.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, use the method of Example 6 to compute the matrix $A^{10}$.

18. $A=\begin{bmatrix}1&0\\-1&2\end{bmatrix}$

## Hint

Find $P$ and $D$ with $A=PDP^{-1}$, then compute $PD^{10}P^{-1}$.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=\begin{vmatrix}\lambda-1&0\\1&\lambda-2\end{vmatrix}=(\lambda-1)(\lambda-2),$$
so the eigenvalues are $1$ and $2$.

For $\lambda=1$: $(A-I)\mathbf{x}=\begin{bmatrix}0&0\\-1&1\end{bmatrix}\mathbf{x}=0$ gives $\mathbf{v}_1=\begin{bmatrix}1\\1\end{bmatrix}$.

For $\lambda=2$: $(A-2I)\mathbf{x}=\begin{bmatrix}-1&0\\-1&0\end{bmatrix}\mathbf{x}=0$ gives $\mathbf{v}_2=\begin{bmatrix}0\\1\end{bmatrix}$.

Thus
$$P=\begin{bmatrix}1&0\\1&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}1&0\\-1&1\end{bmatrix},\qquad D=\begin{bmatrix}1&0\\0&2\end{bmatrix},$$
and
$$A^{10}=PD^{10}P^{-1}=\begin{bmatrix}1&0\\1&1\end{bmatrix}\begin{bmatrix}1&0\\0&1024\end{bmatrix}\begin{bmatrix}1&0\\-1&1\end{bmatrix}=\begin{bmatrix}1&0\\1&1024\end{bmatrix}\begin{bmatrix}1&0\\-1&1\end{bmatrix}=\begin{bmatrix}1&0\\-1023&1024\end{bmatrix}.$$
