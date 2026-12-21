---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.

17. $A = \begin{bmatrix} 5 & 0 & 0 \\ 0 & -1 & -1+i \\ 0 & -1-i & 0 \end{bmatrix}$

## Hint

The first coordinate is already an eigenvector for $\lambda = 5$. For the remaining $2 \times 2$ block solve $\lambda^2 + \lambda - 2 = 0$.

## Solution

The block structure shows that $\mathbf{e}_1 = (1,0,0)$ is an eigenvector with $\lambda = 5$. The lower block $B = \begin{bmatrix} -1 & -1+i \\ -1-i & 0 \end{bmatrix}$ has trace $-1$ and determinant $-( -1+i)(-1-i) = -2$, so its eigenvalues satisfy $\lambda^2 + \lambda - 2 = 0$, that is $\lambda = 1$ and $\lambda = -2$.

For $\lambda = 1$: $-2x + (-1+i)y = 0$ gives $x = \frac{-1+i}{2}y$, so $\mathbf{v}_2 = (-1+i,\ 2,\ 0)$ in the full space, with norm $\sqrt6$.

For $\lambda = -2$: $x + (-1+i)y = 0$ gives $x = (1-i)y$, so $\mathbf{v}_3 = (0,\ 1-i,\ 1)$ with norm $\sqrt3$.

Hence
$$P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \dfrac{-1+i}{\sqrt{6}} & \dfrac{1-i}{\sqrt{3}} \\ 0 & \dfrac{2}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 5 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -2 \end{bmatrix}.$$
Since eigenvectors from different eigenspaces of a Hermitian matrix are orthogonal and the columns are normalized, $P$ is unitary.
