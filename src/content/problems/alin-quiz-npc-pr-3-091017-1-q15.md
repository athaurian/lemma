---
id: "alin-quiz-npc-pr-3-091017-1-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 15
question_label: "C.1"
points: 10
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
correct_choice: "{[[1, 0], [0, 1]], [[0, 1], [0, 1]]}"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
  - "The set definition was read from the page render: V = {[[a, b], [0, a + b]] | a, b in R}."
---

## Problem

1. [10] Diketahui bahwa $V = \left\{ \begin{bmatrix} a & b \\ 0 & a + b \end{bmatrix} \,\middle|\, a, b \in \mathbb{R} \right\}$ adalah subset dari $M^{2 \times 2}$. Buktikan bahwa $V$ merupakan subruang dari $M^{2 \times 2}$ dan berikan salah satu basis dari $V$.

## Hint

A subset is a subspace when it contains the zero matrix and is closed under addition and scalar multiplication. Then find the free parameters.

## Solution

**$V$ is a subspace of $M^{2\times 2}$.**

*Zero vector.* Taking $a = b = 0$ gives $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \in V$.
*Closure under addition.* For $\begin{bmatrix} a & b \\ 0 & a+b \end{bmatrix}$ and $\begin{bmatrix} a' & b' \\ 0 & a'+b' \end{bmatrix}$ in $V$,

$$\begin{bmatrix} a & b \\ 0 & a+b \end{bmatrix} + \begin{bmatrix} a' & b' \\ 0 & a'+b' \end{bmatrix} = \begin{bmatrix} a+a' & b+b' \\ 0 & (a+a')+(b+b') \end{bmatrix} \in V.$$

*Closure under scalar multiplication.* For $k \in \mathbb{R}$,

$$k\begin{bmatrix} a & b \\ 0 & a+b \end{bmatrix} = \begin{bmatrix} ka & kb \\ 0 & k(a+b) \end{bmatrix} \in V.$$

Hence $V$ is a subspace of $M^{2\times2}$.

**A basis of $V$.** Every element satisfies

$$\begin{bmatrix} a & b \\ 0 & a+b \end{bmatrix} = a\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}.$$

The two matrices $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ and $\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}$ span $V$, and they are independent: $a\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ forces $a = 0$ (top-left entry) and $b = 0$ (top-right entry). So

$$\left\{ \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix} \right\}$$

is a basis of $V$, and $\dim V = 2$.
