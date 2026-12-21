---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q41.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 358 / book p. 344)"
rubric_files: []
has_diagram: false
---

## Problem

Find a $3 \times 3$ matrix $A$ that has eigenvalues $\lambda = 0$, $1$, and $-1$ with corresponding eigenvectors
$$\begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}, \quad \begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}, \quad \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$$
respectively.

## Hint

If $P$ has the eigenvectors as columns and $D$ is the diagonal matrix of the eigenvalues, then $A = PDP^{-1}$.

## Solution

Let
$$P = \begin{bmatrix} 0 & 1 & 0 \\ 1 & -1 & 1 \\ -1 & 1 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}.$$
Since $\det(P) = -2 \ne 0$, the eigenvectors are linearly independent and
$$P^{-1} = \begin{bmatrix} 1 & 1/2 & -1/2 \\ 1 & 0 & 0 \\ 0 & 1/2 & 1/2 \end{bmatrix}.$$
Then
$$A = PDP^{-1} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & -1 & -1 \\ 0 & 1 & -1 \end{bmatrix}\begin{bmatrix} 1 & 1/2 & -1/2 \\ 1 & 0 & 0 \\ 0 & 1/2 & 1/2 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ -1 & -1/2 & -1/2 \\ 1 & -1/2 & -1/2 \end{bmatrix}.$$
One checks that $A\begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix} = \mathbf{0}$, $A\begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}$, and $A\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} = -\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$.
