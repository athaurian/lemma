---
id: "dm2-preclass-quiz-07-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 07 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-07"
question_number: 1
question_label: "1"
points: 20
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$'
  - key: "2"
    text: '$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}$'
  - key: "3"
    text: '$\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$'
  - key: "4"
    text: '$\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}$'
correct_choice: "1"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 2)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 3)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (20.00/20.00, overall grade 100.00/100.00)."
  - "The source draws every formula as vector outlines with no text layer. Formulas were transcribed from 300-600 DPI page renders."
  - "The two graph figures are redrawn as TikZ SVGs; every arc was read from 600-DPI renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diketahui $R$ dan $S$ adalah relasi pada himpunan $A = \{a, b, c, d\}$.

Representasi graf untuk relasi $R$ adalah sebagai berikut.

![Directed graph of R on a, b, c, d: a, b and c are pairwise joined in both directions, with loops at a, b, and d](/diagrams/dm2-preclass-quiz-07-q01-fig1.svg)

Representasi graf untuk relasi $S$ adalah sebagai berikut.

![Directed graph of S on a, b, c, d: a and b are joined in both directions, c points to a and to d, with loops at every vertex](/diagrams/dm2-preclass-quiz-07-q01-fig2.svg)

Representasi matriks untuk Relasi yang merepresentasikan $S \circ R$ adalah ...

Select one:

1. $\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$
2. $\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}$
3. $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$
4. $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Read both graphs as 0-1 matrices with rows indexed by the source vertex, then compose: $(x, z) \in S \circ R$ when there exists $y$ with $x\,R\,y$ and $y\,S\,z$.

## Solution

Set both matrices in the vertex order $a, b, c, d$. The matrix of $R$ has a 1 in row $x$ and column $y$ exactly when the graph of $R$ has an arc $x \to y$:

$$M_R = \begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad M_S = \begin{bmatrix} 1 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$

For $S \circ R$ the pair $(x, z)$ is related when there exists $y$ with $(x, y) \in R$ and $(y, z) \in S$, so its matrix is the boolean product $M_R \cdot M_S$. Compute row by row:

- From $a$ or $b$, $R$ reaches $a, b, c$, and $S$ maps those to $\{a, b\} \cup \{a, b\} \cup \{a, c, d\} = \{a, b, c, d\}$.
- From $c$, $R$ reaches $a, b$, and $S$ maps those to $\{a, b\}$.
- From $d$, $R$ reaches $d$, and $S$ maps $d$ to $d$.

Therefore

$$M_{S \circ R} = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix},$$

which is option 1.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 1, state Correct).

Official correct answer (marked with a check in the review): option 1,

$$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$

The composition was recomputed in Python from the two graphs and matches option 1.
