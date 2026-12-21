---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q108.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the spectral decomposition of the matrix.

18. $\begin{bmatrix} -2 & 0 & -36 \\ 0 & -3 & 0 \\ -36 & 0 & -23 \end{bmatrix}$

## Hint

The eigenvalues are $25$, $-3$, $-50$ with unit eigenvectors $\frac{1}{5}(-4,0,3)$, $(0,1,0)$, $\frac{1}{5}(3,0,4)$.

## Solution

The eigenvalues are $25$, $-3$ and $-50$ with unit eigenvectors
$$\mathbf{u}_1 = \frac{1}{5}\begin{bmatrix} -4 \\ 0 \\ 3 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \quad \mathbf{u}_3 = \frac{1}{5}\begin{bmatrix} 3 \\ 0 \\ 4 \end{bmatrix}.$$
Hence
$$\begin{bmatrix} -2 & 0 & -36 \\ 0 & -3 & 0 \\ -36 & 0 & -23 \end{bmatrix} = 25\begin{bmatrix} \frac{16}{25} & 0 & -\frac{12}{25} \\ 0 & 0 & 0 \\ -\frac{12}{25} & 0 & \frac{9}{25} \end{bmatrix} - 3\begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix} - 50\begin{bmatrix} \frac{9}{25} & 0 & \frac{12}{25} \\ 0 & 0 & 0 \\ \frac{12}{25} & 0 & \frac{16}{25} \end{bmatrix}.$$
