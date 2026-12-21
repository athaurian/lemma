---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q110.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

21. Find $A^n$ if $n$ is a positive integer and
$$A=\begin{bmatrix}3&-1&0\\-1&2&-1\\0&-1&3\end{bmatrix}.$$

## Hint

Diagonalize $A=PDP^{-1}$ and multiply out $PD^nP^{-1}$, using that $D^n$ is diagonal with entries $1^n$, $3^n$ and $4^n$.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=\begin{vmatrix}\lambda-3&1&0\\1&\lambda-2&1\\0&1&\lambda-3\end{vmatrix}=(\lambda-1)(\lambda-3)(\lambda-4),$$
so the eigenvalues are $1$, $3$ and $4$, each of algebraic multiplicity $1$. Eigenvectors are
$$\mathbf{v}_1=\begin{bmatrix}1\\2\\1\end{bmatrix}\ (\lambda=1),\qquad \mathbf{v}_3=\begin{bmatrix}1\\0\\-1\end{bmatrix}\ (\lambda=3),\qquad \mathbf{v}_4=\begin{bmatrix}1\\-1\\1\end{bmatrix}\ (\lambda=4).$$
With
$$P=\begin{bmatrix}1&1&1\\2&0&-1\\1&-1&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}\tfrac16&\tfrac13&\tfrac16\\[2pt]\tfrac12&0&-\tfrac12\\[2pt]\tfrac13&-\tfrac13&\tfrac13\end{bmatrix},\qquad D=\begin{bmatrix}1&0&0\\0&3&0\\0&0&4\end{bmatrix},$$
we get $A=PDP^{-1}$ and
$$A^n=PD^nP^{-1}=\begin{bmatrix}\tfrac{4^n}{3}+\tfrac{3^n}{2}+\tfrac16 & \tfrac13-\tfrac{4^n}{3} & \tfrac{4^n}{3}-\tfrac{3^n}{2}+\tfrac16\\[3pt]\tfrac13-\tfrac{4^n}{3} & \tfrac{4^n}{3}+\tfrac23 & \tfrac13-\tfrac{4^n}{3}\\[3pt]\tfrac{4^n}{3}-\tfrac{3^n}{2}+\tfrac16 & \tfrac13-\tfrac{4^n}{3} & \tfrac{4^n}{3}+\tfrac{3^n}{2}+\tfrac16\end{bmatrix}.$$
For example, with $n=1$ the matrix reduces to $A$, and with $n=2$ it gives $A^2=\begin{bmatrix}10&-5&1\\-5&6&-5\\1&-5&10\end{bmatrix}$.
