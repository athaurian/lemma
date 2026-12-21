---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q152.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–18, find the eigenvalues and bases for the eigenspaces of $A$.

18. $A = \begin{bmatrix} 8 & 6 \\ -3 & 2 \end{bmatrix}$

## Hint

Solve the characteristic equation $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$, then find a nonzero vector in the null space of $A - \lambda I$ for each eigenvalue.

## Solution

Here $\operatorname{tr}(A) = 10$ and $\det(A) = 16 + 18 = 34$, so the characteristic equation is

$$\lambda^2 - 10\lambda + 34 = 0,$$

whose solutions are $\lambda = 5 \pm 3i$.

For $\lambda = 5 + 3i$:

$$A - (5 + 3i)I = \begin{bmatrix} 3 - 3i & 6 \\ -3 & -3 - 3i \end{bmatrix}.$$

The second row gives $-3x_1 - (3 + 3i)x_2 = 0$, so $x_1 = -(1 + i)x_2$. Taking $x_2 = -1$ gives the eigenvector $(1 + i,\ -1)^T$, and a basis for this eigenspace is

$$\left\{ \begin{bmatrix} 1 + i \\ -1 \end{bmatrix} \right\}.$$

For $\lambda = 5 - 3i$, conjugating gives $x_1 = -(1 - i)x_2$, so a basis is

$$\left\{ \begin{bmatrix} 1 - i \\ -1 \end{bmatrix} \right\}.$$

As a check, $A\begin{bmatrix} 1 + i \\ -1 \end{bmatrix} = \begin{bmatrix} 2 + 8i \\ -5 - 3i \end{bmatrix} = (5 + 3i)\begin{bmatrix} 1 + i \\ -1 \end{bmatrix}$.
