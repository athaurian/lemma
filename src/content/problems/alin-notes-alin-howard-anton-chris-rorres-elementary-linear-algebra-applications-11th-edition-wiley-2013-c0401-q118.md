---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q118.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

28. (a) Prove that if $\mathbf{v}$ is any $n \times 1$ matrix and $I$ is the $n \times n$ identity matrix, then $I - \mathbf{v}\mathbf{v}^T$ is orthogonally diagonalizable.

(b) Find a matrix $P$ that orthogonally diagonalizes $I - \mathbf{v}\mathbf{v}^T$ if
$$\mathbf{v} = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$$

## Hint

For (a) note that $\mathbf{v}\mathbf{v}^T$ is symmetric. For (b) note that $(I-\mathbf{v}\mathbf{v}^T)\mathbf{v} = (1-\mathbf{v}^T\mathbf{v})\mathbf{v}$ and that vectors orthogonal to $\mathbf{v}$ are fixed.

## Solution

(a) The matrix $\mathbf{v}\mathbf{v}^T$ is symmetric, since $(\mathbf{v}\mathbf{v}^T)^T = \mathbf{v}\mathbf{v}^T$. Hence $I - \mathbf{v}\mathbf{v}^T$ is symmetric as well, and by Theorem 7.2.1 every symmetric matrix is orthogonally diagonalizable.

(b) Here $\mathbf{v}^T\mathbf{v} = 2$, so $(I-\mathbf{v}\mathbf{v}^T)\mathbf{v} = \mathbf{v} - 2\mathbf{v} = -\mathbf{v}$. Every vector orthogonal to $\mathbf{v}$ is fixed. An orthonormal basis of $\mathbf{v}^{\perp}$ is $\frac{1}{\sqrt{2}}(1,0,-1)$ and $(0,1,0)$. Therefore
$$P = \begin{bmatrix} \frac{1}{\sqrt{2}} & 0 & \frac{1}{\sqrt{2}} \\ 0 & 1 & 0 \\ -\frac{1}{\sqrt{2}} & 0 & \frac{1}{\sqrt{2}} \end{bmatrix}, \qquad P^T(I-\mathbf{v}\mathbf{v}^T)P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix},$$
where the first two columns span $\mathbf{v}^{\perp}$ and the last column is $\mathbf{v}/\sqrt{2}$.
