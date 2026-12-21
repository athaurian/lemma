---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.

16. $A = \begin{bmatrix} 0 & 3+i \\ 3-i & -3 \end{bmatrix}$

## Hint

The eigenvalues are $2$ and $-5$. Normalize one eigenvector from each eigenspace.

## Solution

The characteristic polynomial is
$$\lambda(\lambda+3) - (3+i)(3-i) = \lambda^2 + 3\lambda - 10 = (\lambda-2)(\lambda+5),$$
so the eigenvalues are $2$ and $-5$.

For $\lambda = 2$: $(A-2I)\mathbf{v} = 0$ gives $-2x + (3+i)y = 0$, so $\mathbf{v}_1 = (3+i,\ 2)$ with $\|\mathbf{v}_1\|^2 = 10 + 4 = 14$.

For $\lambda = -5$: $(A+5I)\mathbf{v} = 0$ gives $5x + (3+i)y = 0$, so $\mathbf{v}_2 = (-(3+i),\ 5)$ with $\|\mathbf{v}_2\|^2 = 10 + 25 = 35$.

Therefore
$$P = \begin{bmatrix} \dfrac{3+i}{\sqrt{14}} & -\dfrac{3+i}{\sqrt{35}} \\[2mm] \dfrac{2}{\sqrt{14}} & \dfrac{5}{\sqrt{35}} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 \\ 0 & -5 \end{bmatrix},$$
with $P$ unitary since its columns are orthonormal.
