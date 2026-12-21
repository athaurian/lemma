---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q74.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

Find a $3\times 3$ matrix $A$ that has eigenvalues $1$, $-1$, and $0$, and for which

$$\begin{bmatrix}1\\-1\\1\end{bmatrix},\quad\begin{bmatrix}1\\1\\0\end{bmatrix},\quad\begin{bmatrix}1\\-1\\0\end{bmatrix}$$

are their corresponding eigenvectors.

## Hint

Assemble the eigenvectors as the columns of a matrix $P$ and use $A=PDP^{-1}$ with $D$ the diagonal matrix of the eigenvalues.

## Solution

Let

$$P=\begin{bmatrix}1&1&1\\-1&1&-1\\1&0&0\end{bmatrix},\qquad D=\begin{bmatrix}1&0&0\\0&-1&0\\0&0&0\end{bmatrix}.$$

The columns of $P$ are the given eigenvectors and $\det(P)=-2\ne 0$, so $P$ is invertible. The matrix $A=PDP^{-1}$ has eigenvalue $1$ on the first eigenvector, $-1$ on the second and $0$ on the third.

Now

$$P^{-1}=\begin{bmatrix}0&0&1\\1/2&1/2&0\\1/2&-1/2&-1\end{bmatrix},$$

so

$$A=PDP^{-1}=\begin{bmatrix}1&1&1\\-1&1&-1\\1&0&0\end{bmatrix}\begin{bmatrix}1&0&0\\0&-1&0\\0&0&0\end{bmatrix}\begin{bmatrix}0&0&1\\1/2&1/2&0\\1/2&-1/2&-1\end{bmatrix}=\begin{bmatrix}-1/2&-1/2&1\\-1/2&-1/2&-1\\0&0&1\end{bmatrix}.$$

As a check,

$$A\begin{bmatrix}1\\-1\\1\end{bmatrix}=\begin{bmatrix}1\\-1\\1\end{bmatrix},\qquad A\begin{bmatrix}1\\1\\0\end{bmatrix}=\begin{bmatrix}-1\\-1\\0\end{bmatrix},\qquad A\begin{bmatrix}1\\-1\\0\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}.$$
