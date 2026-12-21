---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q105.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the spectral decomposition of the matrix.

15. $\begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$

## Hint

For each unit eigenvector $\mathbf{u}$ with eigenvalue $\lambda$, the term is $\lambda\mathbf{u}\mathbf{u}^T$.

## Solution

The eigenvalues are $4$ and $2$ with unit eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,1)$ and $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(-1,1)$. Hence
$$\begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix} = 4\mathbf{u}_1\mathbf{u}_1^T + 2\mathbf{u}_2\mathbf{u}_2^T = 4\begin{bmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \end{bmatrix} + 2\begin{bmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & \frac{1}{2} \end{bmatrix}.$$
