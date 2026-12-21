---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q102.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-12, find a singular value decomposition of $A$.
$$A = \begin{bmatrix} 3 & 3 \\ 3 & 3 \end{bmatrix}$$

## Hint

$A$ has rank $1$, so $A^TA$ has eigenvalues $36$ and $0$.

## Solution

$$A^TA = \begin{bmatrix} 18 & 18 \\ 18 & 18 \end{bmatrix},$$
with eigenvalues $36$ and $0$. Hence $\sigma_1 = 6$ with $\mathbf{v}_1 = \frac{1}{\sqrt{2}}(1,1)$, and $\sigma_2 = 0$ with $\mathbf{v}_2 = \frac{1}{\sqrt{2}}(-1,1)$. Then
$$\mathbf{u}_1 = \frac{A\mathbf{v}_1}{6} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix},$$
and the second column of $U$ can be any unit vector orthogonal to $\mathbf{u}_1$, for example $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(-1,1)$. Thus
$$U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 6 & 0 \\ 0 & 0 \end{bmatrix}, \qquad V^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.$$
Check: $U\Sigma V^T = 6\mathbf{u}_1\mathbf{v}_1^T = 6 \cdot \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 3 & 3 \end{bmatrix} = A$.
