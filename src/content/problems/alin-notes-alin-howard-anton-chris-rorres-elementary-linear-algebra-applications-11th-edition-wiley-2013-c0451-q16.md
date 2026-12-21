---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.

13. $A = \begin{bmatrix} 4 & 1-i \\ 1+i & 5 \end{bmatrix}$

## Hint

The eigenvalues are $3$ and $6$. Normalize one eigenvector for each eigenspace and use them as the columns of $P$.

## Solution

The characteristic polynomial is $\lambda^2 - 9\lambda + 18 = (\lambda-3)(\lambda-6)$, so the eigenvalues are $3$ and $6$.

For $\lambda = 3$: $(A-3I)\mathbf{v} = 0$ gives $x + (1-i)y = 0$, so $x = (-1+i)y$ and $\mathbf{v}_1 = (-1+i,\ 1)$.

For $\lambda = 6$: $(A-6I)\mathbf{v} = 0$ gives $-2x + (1-i)y = 0$, so $\mathbf{v}_2 = (1-i,\ 2)$.

Normalizing, $\|\mathbf{v}_1\|^2 = 3$ and $\|\mathbf{v}_2\|^2 = 6$, hence
$$P = \begin{bmatrix} \dfrac{-1+i}{\sqrt{3}} & \dfrac{1-i}{\sqrt{6}} \\[2mm] \dfrac{1}{\sqrt{3}} & \dfrac{2}{\sqrt{6}} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 3 & 0 \\ 0 & 6 \end{bmatrix}.$$
One checks that $P^{*}P = I$, so $P$ is unitary.
