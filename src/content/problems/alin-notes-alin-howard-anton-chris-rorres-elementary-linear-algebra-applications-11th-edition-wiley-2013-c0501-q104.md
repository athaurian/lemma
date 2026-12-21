---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q104.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-12, find a singular value decomposition of $A$.
$$A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$$

## Hint

The rows are negatives of each other, so the rank is $1$ and $\sigma_1 = 3$.

## Solution

$$A^TA = \begin{bmatrix} 8 & 4 & -8 \\ 4 & 2 & -4 \\ -8 & -4 & 8 \end{bmatrix} = \begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix},$$
so its eigenvalues are $18, 0, 0$ and $\sigma_1 = 3\sqrt{2}$, $\sigma_2 = \sigma_3 = 0$. Take
$$\mathbf{v}_1 = \frac{1}{3}\begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}, \qquad \mathbf{v}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \\ 0 \end{bmatrix}, \qquad \mathbf{v}_3 = \frac{1}{3\sqrt{5}}\begin{bmatrix} 4 \\ 2 \\ 5 \end{bmatrix},$$
which are orthonormal. Then
$$\mathbf{u}_1 = \frac{A\mathbf{v}_1}{3\sqrt{2}} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}.$$
Hence
$$U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 3\sqrt{2} & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \qquad V = \begin{bmatrix} -2/3 & -1/\sqrt{5} & 4/(3\sqrt{5}) \\ -1/3 & 2/\sqrt{5} & 2/(3\sqrt{5}) \\ 2/3 & 0 & 5/(3\sqrt{5}) \end{bmatrix}.$$
Check: $U\Sigma V^T = 3\sqrt{2}\,\mathbf{u}_1\mathbf{v}_1^T = A$.
