---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q57.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

5. Find a matrix $P$ that orthogonally diagonalizes
$$A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$$
and determine the diagonal matrix $D = P^T A P$.

## Hint

$A$ is symmetric, so it is orthogonally diagonalizable. Compute its eigenvalues and find an orthonormal eigenvector for each.

## Solution

The block form of $A$ shows that $A$ acts on $(x_1, 0, x_3)$ through $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ and fixes $(0,1,0)$. The eigenvalues are therefore $0$, $1$, $2$:
- $\lambda = 2$: $A(1,0,1)^T = (2,0,2)^T$, eigenvector $\mathbf{p}_1 = \dfrac{1}{\sqrt{2}}(1,0,1)^T$.
- $\lambda = 1$: eigenvector $\mathbf{p}_2 = (0,1,0)^T$.
- $\lambda = 0$: $A(1,0,-1)^T = (0,0,0)^T$, eigenvector $\mathbf{p}_3 = \dfrac{1}{\sqrt{2}}(1,0,-1)^T$.

These vectors are already orthonormal, so taking them as columns,
$$P = \begin{bmatrix} 1/\sqrt{2} & 0 & 1/\sqrt{2} \\ 0 & 1 & 0 \\ 1/\sqrt{2} & 0 & -1/\sqrt{2} \end{bmatrix}, \qquad D = P^T A P = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
