---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.

18. $A = \begin{bmatrix} 2 & \dfrac{i}{\sqrt{2}} & -\dfrac{i}{\sqrt{2}} \\[2mm] -\dfrac{i}{\sqrt{2}} & 2 & 0 \\[2mm] \dfrac{i}{\sqrt{2}} & 0 & 2 \end{bmatrix}$

## Hint

Write $A = 2I + B$ and compute the eigenvalues of $B$, or factor the characteristic polynomial $\lambda^3 - 6\lambda^2 + 11\lambda - 6$.

## Solution

Let $w = \frac{i}{\sqrt2}$ and $\bar w = -\frac{i}{\sqrt2}$, so $A = \begin{bmatrix} 2 & w & -w \\ \bar w & 2 & 0 \\ -\bar w & 0 & 2 \end{bmatrix}$. Its characteristic polynomial is
$$\lambda^3 - 6\lambda^2 + 11\lambda - 6 = (\lambda-1)(\lambda-2)(\lambda-3),$$
so the eigenvalues are $1, 2, 3$.

For $\lambda = 1$, solving $(A-I)\mathbf{v} = 0$ gives $y = -\bar w x$ and $z = \bar w x$. Taking $x = i\sqrt2$ gives $\mathbf{v}_1 = (i\sqrt2,\ -1,\ 1)$, of norm $2$.

For $\lambda = 2$, the first column of $A-2I$ vanishes and $y = z$. Taking $\mathbf{v}_2 = (0,\ 1,\ 1)$, of norm $\sqrt2$.

For $\lambda = 3$, similarly $y = \bar w x$ and $z = -\bar w x$. Taking $x = -i\sqrt2$ gives $\mathbf{v}_3 = (-i\sqrt2,\ -1,\ 1)$, of norm $2$.

Hence
$$P = \begin{bmatrix} \dfrac{i}{\sqrt{2}} & 0 & -\dfrac{i}{\sqrt{2}} \\[2mm] -\dfrac{1}{2} & \dfrac{1}{\sqrt{2}} & -\dfrac{1}{2} \\[2mm] \dfrac{1}{2} & \dfrac{1}{\sqrt{2}} & \dfrac{1}{2} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}.$$
The columns are orthonormal, so $P$ is unitary.
