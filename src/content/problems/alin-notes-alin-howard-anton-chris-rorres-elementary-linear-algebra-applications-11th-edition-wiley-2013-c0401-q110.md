---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, determine whether there exists a $3 \times 3$ symmetric matrix whose eigenvalues are $\lambda_1 = -1$, $\lambda_2 = 3$, $\lambda_3 = 7$ and for which the corresponding eigenvectors are as stated. If there is such a matrix, find it, and if there is none, explain why not.

20. $\mathbf{x}_1 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}$, $\mathbf{x}_2 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$, $\mathbf{x}_3 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$

## Hint

For a symmetric matrix, eigenvectors belonging to distinct eigenvalues must be orthogonal. Check $\mathbf{x}_2 \cdot \mathbf{x}_3$.

## Solution

No such matrix exists. For a symmetric matrix with real entries, eigenvectors corresponding to distinct eigenvalues are orthogonal (Theorem 7.2.2(b)). Here $\lambda_2 = 3 \neq 7 = \lambda_3$, but
$$\mathbf{x}_2 \cdot \mathbf{x}_3 = (1,0,0)\cdot(1,1,1) = 1 \neq 0,$$
a contradiction. Hence no $3 \times 3$ symmetric matrix has these eigenvalues and eigenvectors.
