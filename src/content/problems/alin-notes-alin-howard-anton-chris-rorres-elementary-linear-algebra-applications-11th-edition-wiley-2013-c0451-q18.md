---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.

15. $A = \begin{bmatrix} 6 & 2+2i \\ 2-2i & 4 \end{bmatrix}$

## Hint

The eigenvalues are $2$ and $8$. Normalize an eigenvector from each eigenspace and use them as columns.

## Solution

The characteristic polynomial is $(6-\lambda)(4-\lambda) - (2+2i)(2-2i) = \lambda^2 - 10\lambda + 16 = (\lambda-2)(\lambda-8)$, so the eigenvalues are $2$ and $8$.

For $\lambda = 2$: $(A-2I)\mathbf{v} = 0$ gives $4x + (2+2i)y = 0$, so $2x = -(1+i)y$ and $\mathbf{v}_1 = (-(1+i),\ 2)$, with $\|\mathbf{v}_1\|^2 = 6$.

For $\lambda = 8$: $(A-8I)\mathbf{v} = 0$ gives $-2x + (2+2i)y = 0$, so $x = (1+i)y$ and $\mathbf{v}_2 = (1+i,\ 1)$, with $\|\mathbf{v}_2\|^2 = 3$.

Hence
$$P = \begin{bmatrix} -\dfrac{1+i}{\sqrt{6}} & \dfrac{1+i}{\sqrt{3}} \\[2mm] \dfrac{2}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 \\ 0 & 8 \end{bmatrix},$$
and $P$ is unitary because its columns are orthonormal.
