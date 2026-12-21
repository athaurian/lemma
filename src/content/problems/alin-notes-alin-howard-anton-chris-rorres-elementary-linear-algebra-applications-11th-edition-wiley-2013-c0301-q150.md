---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q150.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–18, find the eigenvalues and bases for the eigenspaces of $A$.

16. $A = \begin{bmatrix} -1 & -5 \\ 4 & 7 \end{bmatrix}$

## Hint

Solve the characteristic equation $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$, then find a nonzero vector in the null space of $A - \lambda I$ for each eigenvalue.

## Solution

Here $\operatorname{tr}(A) = 6$ and $\det(A) = (-1)(7) - (-5)(4) = 13$, so the characteristic equation is

$$\lambda^2 - 6\lambda + 13 = 0,$$

whose solutions are $\lambda = 3 \pm 2i$.

For $\lambda = 3 + 2i$:

$$A - (3 + 2i)I = \begin{bmatrix} -4 - 2i & -5 \\ 4 & 4 - 2i \end{bmatrix}.$$

The second row gives $4x_1 + (4 - 2i)x_2 = 0$, so $x_1 = \left(-1 + \tfrac{1}{2}i\right)x_2$. Taking $x_2 = 2$ gives the eigenvector $(-2 + i,\ 2)^T$, and a basis for this eigenspace is

$$\left\{ \begin{bmatrix} -2 + i \\ 2 \end{bmatrix} \right\}.$$

For $\lambda = 3 - 2i$, conjugating gives $x_1 = \left(-1 - \tfrac{1}{2}i\right)x_2$, so a basis is

$$\left\{ \begin{bmatrix} -2 - i \\ 2 \end{bmatrix} \right\}.$$

As a check, $A\begin{bmatrix} -2 + i \\ 2 \end{bmatrix} = \begin{bmatrix} -8 - i \\ 6 + 4i \end{bmatrix} = (3 + 2i)\begin{bmatrix} -2 + i \\ 2 \end{bmatrix}$.
