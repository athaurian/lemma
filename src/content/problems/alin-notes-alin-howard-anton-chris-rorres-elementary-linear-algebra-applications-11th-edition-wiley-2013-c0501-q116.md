---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 22
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q116.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

For the given matrix $A$, use the steps in Example 2 to find matrices $U$, $\Sigma$, and $V^T$ in a singular value decomposition $A = U\Sigma V^T$.

(a) $A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{bmatrix}$

## Hint

Follow Example 2: form $A^TA$, then find its eigenvalues and orthonormal eigenvectors. Set $\sigma_i = \sqrt{\lambda_i}$, compute $\mathbf{u}_i = A\mathbf{v}_i/\sigma_i$, and extend to orthonormal bases.

## Solution

(a) Here $A^TA = \begin{bmatrix} 8 & 4 & -8 \\ 4 & 2 & -4 \\ -8 & -4 & 8 \end{bmatrix}$ has eigenvalues $18, 0, 0$, so the singular values are $3\sqrt{2}, 0$. With orthonormal eigenvectors
$$\mathbf{v}_1 = \frac{1}{3}\begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}, \qquad \mathbf{v}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \\ 0 \end{bmatrix}, \qquad \mathbf{v}_3 = \frac{1}{3\sqrt{5}}\begin{bmatrix} 4 \\ 2 \\ 5 \end{bmatrix},$$
we get $\mathbf{u}_1 = A\mathbf{v}_1/(3\sqrt{2}) = \frac{1}{\sqrt{2}}(1,-1)$ and $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,1)$. Hence
$$U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 3\sqrt{2} & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \qquad V = \begin{bmatrix} -2/3 & -1/\sqrt{5} & 4/(3\sqrt{5}) \\ -1/3 & 2/\sqrt{5} & 2/(3\sqrt{5}) \\ 2/3 & 0 & 5/(3\sqrt{5}) \end{bmatrix}.$$

(b) Here $A^TA = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$, so the singular values are $\sqrt{3}, \sqrt{2}$ with $\mathbf{v}_1 = (1,0)$, $\mathbf{v}_2 = (0,1)$. Then
$$\mathbf{u}_1 = \frac{1}{\sqrt{3}}\begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}, \qquad \mathbf{u}_3 = \frac{1}{\sqrt{6}}\begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}.$$
So
$$U = \begin{bmatrix} 1/\sqrt{3} & 0 & 2/\sqrt{6} \\ 1/\sqrt{3} & 1/\sqrt{2} & -1/\sqrt{6} \\ -1/\sqrt{3} & 1/\sqrt{2} & 1/\sqrt{6} \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} \sqrt{3} & 0 \\ 0 & \sqrt{2} \\ 0 & 0 \end{bmatrix}, \qquad V^T = I.$$
