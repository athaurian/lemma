---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q103.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-12, find a singular value decomposition of $A$.
$$A = \begin{bmatrix} -2 & 2 \\ -1 & 1 \\ 2 & -2 \end{bmatrix}$$

## Hint

The columns are multiples of each other, so the rank is $1$ and $A^TA$ has eigenvalues $18$ and $0$.

## Solution

$$A^TA = \begin{bmatrix} 9 & -9 \\ -9 & 9 \end{bmatrix},$$
with eigenvalues $18$ and $0$. Hence $\sigma_1 = 3\sqrt{2}$ with $\mathbf{v}_1 = \frac{1}{\sqrt{2}}(-1,1)$ and $\sigma_2 = 0$ with $\mathbf{v}_2 = \frac{1}{\sqrt{2}}(1,1)$. Then
$$\mathbf{u}_1 = \frac{A\mathbf{v}_1}{3\sqrt{2}} = \frac{1}{3}\begin{bmatrix} 2 \\ 1 \\ -2 \end{bmatrix}.$$
Complete $\mathbf{u}_1$ to an orthonormal basis of $R^3$, for example with $\mathbf{u}_2 = \frac{1}{\sqrt{5}}(1,-2,0)$ and $\mathbf{u}_3 = \frac{1}{3\sqrt{5}}(-4,-2,-5)$. Thus
$$U = \begin{bmatrix} 2/3 & 1/\sqrt{5} & -4/(3\sqrt{5}) \\ 1/3 & -2/\sqrt{5} & -2/(3\sqrt{5}) \\ -2/3 & 0 & -5/(3\sqrt{5}) \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 3\sqrt{2} & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}, \qquad V^T = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}.$$
Check: $U\Sigma V^T = \sigma_1\mathbf{u}_1\mathbf{v}_1^T = A$.
