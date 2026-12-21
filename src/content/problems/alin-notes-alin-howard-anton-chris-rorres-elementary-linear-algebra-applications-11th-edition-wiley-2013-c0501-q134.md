---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q134.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Find a singular value decomposition of $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$.

## Hint

$A^TA = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$ has eigenvalues $4$ and $0$.

## Solution

\[A^TA = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}\]
has eigenvalues $4$ and $0$, so $\sigma_1 = 2$ and $\sigma_2 = 0$, with unit eigenvectors
\[\mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}.\]
Then
\[\mathbf{u}_1 = \frac{A\mathbf{v}_1}{2} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}.\]
Hence
\[U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}, \qquad V^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.\]
