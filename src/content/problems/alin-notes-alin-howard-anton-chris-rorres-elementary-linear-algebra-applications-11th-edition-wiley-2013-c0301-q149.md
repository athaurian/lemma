---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q149.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–18, find the eigenvalues and bases for the eigenspaces of $A$.

15. $A = \begin{bmatrix} 4 & -5 \\ 1 & 0 \end{bmatrix}$

## Hint

Solve the characteristic equation $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$, then find a nonzero vector in the null space of $A - \lambda I$ for each eigenvalue.

## Solution

Here $\operatorname{tr}(A) = 4$ and $\det(A) = 0 \cdot 4 - (-5)(1) = 5$, so the characteristic equation is

$$\lambda^2 - 4\lambda + 5 = 0,$$

whose solutions are $\lambda = 2 \pm i$.

For $\lambda = 2 + i$:

$$A - (2 + i)I = \begin{bmatrix} 2 - i & -5 \\ 1 & -2 - i \end{bmatrix}.$$

The second row gives $x_1 - (2 + i)x_2 = 0$, so $x_1 = (2 + i)x_2$. Taking $x_2 = 1$ gives the eigenvector $(2 + i,\ 1)^T$, and a basis for this eigenspace is

$$\left\{ \begin{bmatrix} 2 + i \\ 1 \end{bmatrix} \right\}.$$

For $\lambda = 2 - i$, conjugating the entries gives $x_1 = (2 - i)x_2$, so a basis is

$$\left\{ \begin{bmatrix} 2 - i \\ 1 \end{bmatrix} \right\}.$$

As a check, $A\begin{bmatrix} 2 + i \\ 1 \end{bmatrix} = \begin{bmatrix} 3 + 4i \\ 2 + i \end{bmatrix} = (2 + i)\begin{bmatrix} 2 + i \\ 1 \end{bmatrix}$.
