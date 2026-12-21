---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q101.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-12, find a singular value decomposition of $A$.
$$A = \begin{bmatrix} 4 & 6 \\ 0 & 4 \end{bmatrix}$$

## Hint

$A^TA = \begin{bmatrix} 16 & 24 \\ 24 & 52 \end{bmatrix}$ has eigenvalues $64$ and $4$.

## Solution

$$A^TA = \begin{bmatrix} 16 & 24 \\ 24 & 52 \end{bmatrix}, \qquad \det(\lambda I - A^TA) = \lambda^2 - 68\lambda + 256 = (\lambda - 64)(\lambda - 4).$$
So $\sigma_1 = 8$ with $\mathbf{v}_1 = \frac{1}{\sqrt{5}}(1,2)$ and $\sigma_2 = 2$ with $\mathbf{v}_2 = \frac{1}{\sqrt{5}}(-2,1)$. Then
$$\mathbf{u}_1 = \frac{A\mathbf{v}_1}{8} = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{A\mathbf{v}_2}{2} = \frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \end{bmatrix}.$$
Hence
$$U = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 8 & 0 \\ 0 & 2 \end{bmatrix}, \qquad V^T = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 & 2 \\ -2 & 1 \end{bmatrix},$$
and one checks that $U\Sigma V^T = A$.
