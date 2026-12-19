---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q104"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 104
question_label: "Exercise 13"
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

$$M_R = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$

Find the matrix representing

a) $R^{-1}$. b) $\overline{R}$. c) $R^2$.

## Hint

Transpose for the inverse, interchange $0$ and $1$ for the complement, and take the Boolean square for $R^2$.

## Solution

a) $M_{R^{-1}} = M_R^{T}$. Here $M_R$ is symmetric, since the entry $(i, j)$ equals the entry $(j, i)$ for every $i, j$, so

$$M_{R^{-1}} = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$

b) $\overline{R}$ contains exactly the pairs not in $R$, so every entry is flipped:

$$M_{\overline{R}} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$

c) $M_{R^2} = M_R^{[2]} = M_R \odot M_R$. Every entry of the Boolean square is $1$: row $1$ of $M_R$ is $(0, 1, 1)$ and each column has a $1$ in row $2$ or row $3$, row $2$ is $(1, 1, 0)$ and each column has a $1$ in row $1$ or row $2$, and row $3$ is $(1, 0, 1)$ and each column has a $1$ in row $1$ or row $3$. Hence

$$M_{R^2} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}.$$
