---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 35
question_label: "T3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q125.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 431 / book p. 417)"
rubric_files: []
has_diagram: false
---

## Problem

T3. Find a spectral decomposition of the matrix $A$ in Exercise T2.
$$A = \begin{bmatrix} -4 & 2 & -2 \\ 2 & -7 & 4 \\ -2 & 4 & -7 \end{bmatrix}$$

## Hint

Use the orthonormal eigenvectors from T2: group the two terms for the repeated eigenvalue $-3$.

## Solution

Using the orthonormal eigenvectors from T2,
$$A = -12\,\mathbf{u}_1\mathbf{u}_1^T - 3\,(\mathbf{u}_2\mathbf{u}_2^T + \mathbf{u}_3\mathbf{u}_3^T)$$
with $\mathbf{u}_1 = \frac{1}{3}(1,-2,2)$, $\mathbf{u}_2 = \frac{1}{\sqrt{5}}(2,1,0)$ and $\mathbf{u}_3 = \frac{1}{3\sqrt{5}}(-2,4,5)$. Written out,
$$A = -12\begin{bmatrix} \frac{1}{9} & -\frac{2}{9} & \frac{2}{9} \\ -\frac{2}{9} & \frac{4}{9} & -\frac{4}{9} \\ \frac{2}{9} & -\frac{4}{9} & \frac{4}{9} \end{bmatrix} - 3\begin{bmatrix} \frac{8}{9} & \frac{2}{9} & -\frac{2}{9} \\ \frac{2}{9} & \frac{5}{9} & \frac{4}{9} \\ -\frac{2}{9} & \frac{4}{9} & \frac{5}{9} \end{bmatrix}.$$
