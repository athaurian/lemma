---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q108.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

19. Let
$$A=\begin{bmatrix}-1&7&-1\\0&1&0\\0&15&-2\end{bmatrix}\quad\text{and}\quad P=\begin{bmatrix}1&1&1\\0&0&1\\1&0&5\end{bmatrix}.$$
Confirm that $P$ diagonalizes $A$, and then compute $A^{11}$.

## Hint

Check that the columns of $P$ are eigenvectors of $A$, so that $AP=PD$ for a diagonal $D$. Then $A^{11}=PD^{11}P^{-1}$.

## Solution

Compute the columns of $AP$ and compare with those of $P$:
$$AP=\begin{bmatrix}-2&-1&1\\0&0&1\\-2&0&5\end{bmatrix},$$
and
$$A\begin{bmatrix}1\\0\\1\end{bmatrix}=-2\begin{bmatrix}1\\0\\1\end{bmatrix},\qquad A\begin{bmatrix}1\\0\\0\end{bmatrix}=-1\begin{bmatrix}1\\0\\0\end{bmatrix},\qquad A\begin{bmatrix}1\\1\\5\end{bmatrix}=1\begin{bmatrix}1\\1\\5\end{bmatrix}.$$
Hence $AP=PD$ with $D=\text{diag}(-2,-1,1)$, and since $\det P=1\ne 0$,
$$P^{-1}AP=D=\begin{bmatrix}-2&0&0\\0&-1&0\\0&0&1\end{bmatrix},$$
which confirms that $P$ diagonalizes $A$. Also
$$P^{-1}=\begin{bmatrix}0&-5&1\\1&4&-1\\0&1&0\end{bmatrix}.$$
Therefore
$$A^{11}=PD^{11}P^{-1}=P\begin{bmatrix}(-2)^{11}&0&0\\0&(-1)^{11}&0\\0&0&1\end{bmatrix}P^{-1}=P\begin{bmatrix}-2048&0&0\\0&-1&0\\0&0&1\end{bmatrix}P^{-1}=\begin{bmatrix}-1&10237&-2047\\0&1&0\\0&10245&-2048\end{bmatrix}.$$
