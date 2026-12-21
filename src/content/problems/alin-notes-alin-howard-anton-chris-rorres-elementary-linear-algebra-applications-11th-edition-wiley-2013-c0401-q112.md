---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q112.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

22. Assuming that $b \neq 0$, find a matrix that orthogonally diagonalizes
$$\begin{bmatrix} a & b \\ b & a \end{bmatrix}$$

## Hint

The eigenvectors are $(1,1)$ and $(1,-1)$ for the eigenvalues $a+b$ and $a-b$.

## Solution

Eigenvectors of $\begin{bmatrix} a & b \\ b & a \end{bmatrix}$ are $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,1)$ with eigenvalue $a+b$ and $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1)$ with eigenvalue $a-b$. Thus
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \qquad P^T\begin{bmatrix} a & b \\ b & a \end{bmatrix}P = \begin{bmatrix} a+b & 0 \\ 0 & a-b \end{bmatrix}.$$
Since $b \neq 0$ the two eigenvalues are distinct.
