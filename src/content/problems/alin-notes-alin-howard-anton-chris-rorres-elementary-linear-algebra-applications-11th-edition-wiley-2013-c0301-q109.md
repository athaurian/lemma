---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q109.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

20. Let
$$A=\begin{bmatrix}1&-2&8\\0&-1&0\\0&0&-1\end{bmatrix}\quad\text{and}\quad P=\begin{bmatrix}1&-4&1\\1&0&0\\0&1&0\end{bmatrix}.$$
Confirm that $P$ diagonalizes $A$, and then compute each of the following powers of $A$.

(a) $A^{1000}$ (b) $A^{-1000}$ (c) $A^{2301}$ (d) $A^{-2301}$

## Hint

Verify $AP=PD$ with $D=\text{diag}(-1,-1,1)$, then use $A^k=PD^kP^{-1}$ and the fact that $(-1)^k$ depends only on the parity of $k$.

## Solution

The columns of $P$ are $\mathbf{p}_1=\begin{bmatrix}1\\1\\0\end{bmatrix}$, $\mathbf{p}_2=\begin{bmatrix}-4\\0\\1\end{bmatrix}$, $\mathbf{p}_3=\begin{bmatrix}1\\0\\0\end{bmatrix}$, and
$$A\mathbf{p}_1=\begin{bmatrix}-1\\-1\\0\end{bmatrix}=-\mathbf{p}_1,\qquad A\mathbf{p}_2=\begin{bmatrix}4\\0\\-1\end{bmatrix}=-\mathbf{p}_2,\qquad A\mathbf{p}_3=\begin{bmatrix}1\\0\\0\end{bmatrix}=\mathbf{p}_3.$$
Thus $AP=PD$ with $D=\text{diag}(-1,-1,1)$, and $P$ is invertible with
$$P^{-1}=\begin{bmatrix}0&1&0\\0&0&1\\1&-1&4\end{bmatrix},$$
so $P^{-1}AP=D$.

Since $(-1)^{1000}=1$ and $(-1)^{2301}=-1$:
$$D^{1000}=I,\qquad D^{-1000}=I,\qquad D^{2301}=D,\qquad D^{-2301}=D.$$
Therefore
(a) $A^{1000}=PD^{1000}P^{-1}=I$.

(b) $A^{-1000}=I$.

(c) $A^{2301}=PDP^{-1}=A$.

(d) $A^{-2301}=A$. This also follows from $A^2=P D^2 P^{-1}=I$.
