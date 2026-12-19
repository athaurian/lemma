---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q105"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 105
question_label: "Exercise 14"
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

Let $R_1$ and $R_2$ be relations on a set $A$ represented by the matrices

$$M_{R_1} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 0 & 0 \end{bmatrix} \text{ and } M_{R_2} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}.$$

Find the matrices that represent

a) $R_1 \cup R_2$. b) $R_1 \cap R_2$. c) $R_2 \circ R_1$.

d) $R_1 \circ R_1$. e) $R_1 \oplus R_2$.

## Hint

Union, intersection and symmetric difference act entrywise as OR, AND and XOR, while composition corresponds to the Boolean product with the order of the factors reversed.

## Solution

Union, intersection and symmetric difference are computed entry by entry with logical OR, AND, and XOR. For composition, $M_{R_2 \circ R_1} = M_{R_1} \odot M_{R_2}$, because $(a, c) \in R_2 \circ R_1$ iff for some $b$, $(a, b) \in R_1$ and $(b, c) \in R_2$.

a) $M_{R_1 \cup R_2} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$

b) $M_{R_1 \cap R_2} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \end{bmatrix}$

c) $M_{R_2 \circ R_1} = M_{R_1} \odot M_{R_2} = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 1 & 1 \\ 0 & 1 & 0 \end{bmatrix}$

d) $M_{R_1 \circ R_1} = M_{R_1} \odot M_{R_1} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 0 & 1 & 0 \end{bmatrix}$

e) $M_{R_1 \oplus R_2} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \end{bmatrix}$

As a check for (c), the $(1, 1)$ entry is $(0 \wedge 0) \vee (1 \wedge 0) \vee (0 \wedge 1) = 0$, while the $(1, 2)$ entry is $(0 \wedge 1) \vee (1 \wedge 1) \vee (0 \wedge 1) = 1$.
