---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

22. Show that the matrices
$$A=\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}\quad\text{and}\quad B=\begin{bmatrix}3&0&0\\0&0&0\\0&0&0\end{bmatrix}$$
are similar.

## Hint

Show that both matrices are diagonalizable with the same eigenvalues, or exhibit an invertible $P$ with $P^{-1}AP=B$.

## Solution

The eigenvalues of $A$ are $3$, $0$ and $0$: indeed
$$A\begin{bmatrix}1\\1\\1\end{bmatrix}=3\begin{bmatrix}1\\1\\1\end{bmatrix},\qquad A\begin{bmatrix}-1\\1\\0\end{bmatrix}=0,\qquad A\begin{bmatrix}-1\\0\\1\end{bmatrix}=0,$$
and these three vectors are linearly independent. The matrix $A$ is symmetric, hence diagonalizable. The eigenvalues of $B$ are plainly $3$, $0$ and $0$, and $B$ is already diagonal. Two diagonalizable matrices with the same eigenvalues are similar, since both are similar to $\text{diag}(3,0,0)$.

Explicitly, with
$$P=\begin{bmatrix}1&-1&-1\\1&1&0\\1&0&1\end{bmatrix},$$
whose columns are the eigenvectors above, $\det P=3\ne 0$ and
$$P^{-1}AP=\begin{bmatrix}3&0&0\\0&0&0\\0&0&0\end{bmatrix}=B.$$
