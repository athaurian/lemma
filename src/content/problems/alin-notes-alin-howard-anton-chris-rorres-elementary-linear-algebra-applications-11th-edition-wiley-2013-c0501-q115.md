---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 21
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
references:
  - kind: example
    label: "Example 2"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 531
    excerpt: |
      Find a singular value decomposition of $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \\ 1 & 0 \end{bmatrix}$.
has_diagram: false
---

## Problem

Use your technology utility to duplicate the computations in Example 2.

## Hint

Compute $A^TA$, its eigenvalues and unit eigenvectors, then $\mathbf{u}_i = A\mathbf{v}_i/\sigma_i$ and complete the $\mathbf{u}$'s to an orthonormal basis.

## Solution

For $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \\ 1 & 0 \end{bmatrix}$,
$$A^TA = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix},$$
with eigenvalues $3$ and $1$ and unit eigenvectors $\mathbf{v}_1 = \frac{1}{\sqrt{2}}(1,1)$, $\mathbf{v}_2 = \frac{1}{\sqrt{2}}(-1,1)$. Hence $\sigma_1 = \sqrt{3}$ and $\sigma_2 = 1$. Next,
$$\mathbf{u}_1 = \frac{A\mathbf{v}_1}{\sqrt{3}} = \frac{1}{\sqrt{6}}\begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{A\mathbf{v}_2}{1} = \frac{1}{\sqrt{2}}\begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}, \qquad \mathbf{u}_3 = \mathbf{u}_1 \times \mathbf{u}_2 = \frac{1}{\sqrt{3}}\begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix}.$$
So
$$U = \begin{bmatrix} 2/\sqrt{6} & 0 & -1/\sqrt{3} \\ 1/\sqrt{6} & 1/\sqrt{2} & 1/\sqrt{3} \\ 1/\sqrt{6} & -1/\sqrt{2} & 1/\sqrt{3} \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} \sqrt{3} & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad V^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.$$
A utility returns the same singular values $\sqrt{3}$ and $1$, and the same factors up to sign choices in the columns. Checking: $U\Sigma V^T = \sqrt{3}\,\mathbf{u}_1\mathbf{v}_1^T + 1\,\mathbf{u}_2\mathbf{v}_2^T = A$.
