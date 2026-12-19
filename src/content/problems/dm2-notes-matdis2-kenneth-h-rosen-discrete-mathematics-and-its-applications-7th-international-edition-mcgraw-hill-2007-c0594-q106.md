---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q106"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 106
question_label: "Exercise 15"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 617 / book p. 596)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation represented by the matrix

$$M_R = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}.$$

Find the matrices that represent

a) $R^2$. b) $R^3$. c) $R^4$.

## Hint

Use $M_{R^n} = M_R^{[n]}$, the $n$-fold Boolean product of $M_R$ with itself.

## Solution

The matrix of $R^n$ is the $n$-th Boolean power of $M_R$, so multiply by $M_R$ repeatedly using Boolean arithmetic.

a) $M_{R^2} = M_R \odot M_R = \begin{bmatrix} 0 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$

b) $M_{R^3} = M_{R^2} \odot M_R = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$

c) $M_{R^4} = M_{R^3} \odot M_R = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$

For example, in (a) the $(1, 3)$ entry is $(0 \wedge 0) \vee (1 \wedge 1) \vee (0 \wedge 0) = 1$, while the $(1, 1)$ entry is $(0 \wedge 0) \vee (1 \wedge 0) \vee (0 \wedge 1) = 0$.
