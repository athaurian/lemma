---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q135.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 539 / book p. 525)"
rubric_files: []
has_diagram: false
---

## Problem

Find a singular value decomposition of $A = \begin{bmatrix} 1 & 1 \\ 0 & 0 \\ 1 & 1 \end{bmatrix}$.

## Hint

$A^TA = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$ has eigenvalues $4$ and $0$.

## Solution

\[A^TA = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}\]
has eigenvalues $4$ and $0$, so $\sigma_1 = 2$, $\sigma_2 = 0$, with
\[\mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}.\]
Then
\[\mathbf{u}_1 = \frac{A\mathbf{v}_1}{2} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}.\]
Complete to an orthonormal basis of $R^3$ with, for example, $\mathbf{u}_2 = (0,1,0)$ and $\mathbf{u}_3 = \frac{1}{\sqrt{2}}(-1,0,1)$. Hence
\[U = \begin{bmatrix} 1/\sqrt{2} & 0 & -1/\sqrt{2} \\ 0 & 1 & 0 \\ 1/\sqrt{2} & 0 & 1/\sqrt{2} \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 2 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}, \qquad V^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.\]
