---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q106.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the spectral decomposition of the matrix.

16. $\begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}$

## Hint

Find unit eigenvectors for $\lambda = 7$ and $\lambda = 2$.

## Solution

The eigenvalues are $7$ and $2$ with unit eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt{5}}(-2,1)$ and $\mathbf{u}_2 = \frac{1}{\sqrt{5}}(1,2)$. Hence
$$\begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix} = 7\begin{bmatrix} \frac{4}{5} & -\frac{2}{5} \\ -\frac{2}{5} & \frac{1}{5} \end{bmatrix} + 2\begin{bmatrix} \frac{1}{5} & \frac{2}{5} \\ \frac{2}{5} & \frac{4}{5} \end{bmatrix}.$$
