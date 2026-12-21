---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q48.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, confirm by multiplication that $x$ is an eigenvector of $A$, and find the corresponding eigenvalue.

1. $A=\begin{bmatrix}1&2\\3&2\end{bmatrix}$; $x=\begin{bmatrix}1\\-1\end{bmatrix}$

## Hint

Compute $Ax$ and check whether the result is a scalar multiple of $x$. The scalar is the eigenvalue.

## Solution

$$Ax=\begin{bmatrix}1&2\\3&2\end{bmatrix}\begin{bmatrix}1\\-1\end{bmatrix}=\begin{bmatrix}1\cdot 1+2\cdot(-1)\\3\cdot 1+2\cdot(-1)\end{bmatrix}=\begin{bmatrix}-1\\1\end{bmatrix}=-1\begin{bmatrix}1\\-1\end{bmatrix}=-1x.$$

Since $x\ne 0$ and $Ax=(-1)x$, $x$ is an eigenvector of $A$, and the corresponding eigenvalue is $\lambda=-1$.
