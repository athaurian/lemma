---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q28.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

Find the eigenvalues of
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ k^3 & -3k^2 & 3k \end{bmatrix}.$$

## Hint

Expand $\det(\lambda I - A)$ along the first row, or recognize $A$ as a companion matrix whose characteristic polynomial is a perfect cube.

## Solution

Compute
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 & 0 \\ 0 & \lambda & -1 \\ -k^3 & 3k^2 & \lambda - 3k \end{vmatrix}.$$
Expanding along the first row,
$$\det(\lambda I - A) = \lambda\left(\lambda(\lambda - 3k) + 3k^2\right) - k^3 = \lambda^3 - 3k\lambda^2 + 3k^2\lambda - k^3 = (\lambda - k)^3.$$
So the characteristic equation is $(\lambda - k)^3 = 0$, and the only eigenvalue is
$$\lambda = k,$$
with algebraic multiplicity $3$. The eigenspace for $k$ is $\ker(A - kI)$, which has dimension $1$.
