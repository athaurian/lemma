---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q100.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-12, find a singular value decomposition of $A$.
$$A = \begin{bmatrix} -3 & 0 \\ 0 & -4 \end{bmatrix}$$

## Hint

$A^TA$ is diagonal with eigenvalues $16$ and $9$. Order the singular values decreasing.

## Solution

$$A^TA = \begin{bmatrix} 9 & 0 \\ 0 & 16 \end{bmatrix},$$
so $\sigma_1 = 4$ with $\mathbf{v}_1 = (0,1)$ and $\sigma_2 = 3$ with $\mathbf{v}_2 = (1,0)$. Thus
$$V = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 4 & 0 \\ 0 & 3 \end{bmatrix}.$$
Next,
$$\mathbf{u}_1 = \frac{A\mathbf{v}_1}{4} = \begin{bmatrix} 0 \\ -1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{A\mathbf{v}_2}{3} = \begin{bmatrix} -1 \\ 0 \end{bmatrix},$$
so
$$U = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}.$$
Check:
$$U\Sigma V^T = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} -3 & 0 \\ 0 & -4 \end{bmatrix} = A.$$
