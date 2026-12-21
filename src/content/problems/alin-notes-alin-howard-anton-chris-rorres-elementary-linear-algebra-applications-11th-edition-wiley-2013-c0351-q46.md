---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 358 / book p. 344)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the matrices
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix} \quad \text{and} \quad D = \begin{bmatrix} d_1 & 0 & 0 \\ 0 & d_2 & 0 \\ 0 & 0 & d_3 \end{bmatrix}$$
are similar if
$$d_k = \cos\frac{2\pi k}{3} + i\sin\frac{2\pi k}{3} \quad (k = 1, 2, 3).$$

## Hint

The numbers $d_k$ are the cube roots of unity, that is, the roots of $\lambda^3 - 1$, which is also the characteristic polynomial of $A$. Find eigenvectors of $A$ for each $d_k$.

## Solution

Each $d_k$ is a cube root of unity, $d_k^3 = 1$, and $D$ is diagonal with the three distinct values
$$d_1 = \omega, \quad d_2 = \omega^2, \quad d_3 = 1, \qquad \omega = e^{2\pi i/3}.$$

The characteristic polynomial of $A$ is
$$\det(\lambda I - A) = \lambda^3 - 1 = (\lambda - d_1)(\lambda - d_2)(\lambda - d_3),$$
so $A$ has the same three distinct eigenvalues as $D$.

For each $k$ let $\mathbf{p}_k = \begin{bmatrix} 1 \\ d_k \\ d_k^2 \end{bmatrix}$. Since $d_k^3 = 1$,
$$A\mathbf{p}_k = \begin{bmatrix} d_k \\ d_k^2 \\ 1 \end{bmatrix} = d_k\begin{bmatrix} 1 \\ d_k \\ d_k^2 \end{bmatrix} = d_k\mathbf{p}_k,$$
so $\mathbf{p}_k$ is an eigenvector of $A$ for $d_k$.

Let $P = [\mathbf{p}_1\ \mathbf{p}_2\ \mathbf{p}_3]$. Its columns are eigenvectors for the three distinct eigenvalues, hence linearly independent, so $P$ is invertible and
$$AP = PD \implies P^{-1}AP = D.$$
Therefore $A$ and $D$ are similar.
