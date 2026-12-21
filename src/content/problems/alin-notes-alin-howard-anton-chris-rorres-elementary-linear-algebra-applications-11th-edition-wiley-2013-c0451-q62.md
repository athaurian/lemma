---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q62.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

10. Find a unitary matrix $U$ that diagonalizes
$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}$$
and determine the diagonal matrix $D = U^{-1}AU$.

## Hint

Compute the eigenvalues from $\det(\lambda I - A) = (\lambda - 1)^3 + 1 = 0$ and find an eigenvector for each. Normalize the eigenvectors and use them as the columns of $U$.

## Solution

Expanding along the first row,
$$\det(\lambda I - A) = (\lambda - 1)^3 + 1,$$
so $(\lambda - 1)^3 = -1$, that is, $\lambda - 1$ is one of the cube roots of $-1$: $-1$, $\frac{1+i\sqrt{3}}{2}$, $\frac{1-i\sqrt{3}}{2}$. Hence
$$\lambda_1 = 2, \qquad \lambda_2 = \frac{1-i\sqrt{3}}{2}, \qquad \lambda_3 = \frac{1+i\sqrt{3}}{2}.$$

Solving $(A - \lambda I)\mathbf{x} = 0$ gives eigenvectors
$$\lambda_1 = 2:\ \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}, \qquad \lambda_2:\ \begin{bmatrix} -1/2 - i\sqrt{3}/2 \\ -1/2 + i\sqrt{3}/2 \\ 1 \end{bmatrix}, \qquad \lambda_3:\ \begin{bmatrix} -1/2 + i\sqrt{3}/2 \\ -1/2 - i\sqrt{3}/2 \\ 1 \end{bmatrix},$$
each of length $\sqrt{3}$. (The eigenvalues are distinct and $A$ is normal, $AA^* = A^*A$, so the corresponding unit eigenvectors are automatically orthogonal.)

Thus
$$U = \frac{1}{\sqrt{3}}\begin{bmatrix} 1 & -1/2 - i\sqrt{3}/2 & -1/2 + i\sqrt{3}/2 \\ 1 & -1/2 + i\sqrt{3}/2 & -1/2 - i\sqrt{3}/2 \\ 1 & 1 & 1 \end{bmatrix}$$
is unitary, and
$$D = U^{-1}AU = \begin{bmatrix} 2 & 0 & 0 \\ 0 & \frac{1-i\sqrt{3}}{2} & 0 \\ 0 & 0 & \frac{1+i\sqrt{3}}{2} \end{bmatrix}.$$
