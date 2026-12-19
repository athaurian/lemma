---
id: "dm2-preclass-quiz-11-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-11"
question_number: 6
question_label: "6"
points: 12
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 11_ Attempt review.pdf (pp. 15-16)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 6 correct (12.00/12.00, overall grade 100.00/100.00)."
  - "The directed graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-11-q06-fig1.tex) and compared against a 600 DPI source crop."
  - "The filled-in values belong to the recorded attempt. They are left out of the statement and recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan graf berikut.

![Directed graph on vertices a, b, c, d, e](/diagrams/dm2-preclass-quiz-11-q06-fig1.svg)

Tentukan jumlah komponen terhubung kuat pada graf tersebut (tulis angkanya saja) yang terdiri dari

- 1 vertex: $\square$
- 2 vertex: $\square$
- 3 vertex: $\square$
- 4 vertex: $\square$
- 5 vertex: $\square$

Dengan demikian, graf tersebut memiliki total sebanyak $\square$ komponen terhubung kuat.

Tentukan apakah komponen berikut merupakan komponen terhubung kuat pada graf tersebut.

- Komponen $\{a\}$: $\square$
- Komponen $\{c\}$: $\square$
- Komponen $\{b, c\}$: $\square$
- Komponen $\{b, e\}$: $\square$
- Komponen $\{a, b, c\}$: $\square$
- Komponen $\{a, b, e\}$: $\square$
- Komponen $\{a, b, c, d\}$: $\square$
- Komponen $\{a, b, d, e\}$: $\square$

## Hint

Two vertices lie in the same strongly connected component when each can reach the other. Look for directed cycles first, then check which vertices are left outside them.

## Solution

The directed edges are $b \to a$, $b \to c$, $b \to e$, $c \to d$, $d \to b$ and $e \to a$.

Strong components. The cycle $b \to c \to d \to b$ puts $b$, $c$ and $d$ in one component of size $3$. Vertex $a$ has no outgoing edge, so it is a singleton. Vertex $e$ reaches $a$ but nothing returns from $a$ to $e$, so $e$ is also a singleton. That gives one component with $3$ vertices and two with $1$ vertex, hence $2$ for 1 vertex, $1$ for 3 vertices, $0$ for the other sizes, and $3$ components in total.

Component checks:

- $\{a\}$: merupakan komponen terhubung kuat.
- $\{c\}$: bukan, since $c$ belongs to $\{b, c, d\}$.
- $\{b, c\}$: bukan, it is only part of $\{b, c, d\}$.
- $\{b, e\}$: bukan, $b$ and $e$ lie in different components.
- $\{a, b, c\}$: bukan, it merges two components.
- $\{a, b, e\}$: bukan, it merges two components.
- $\{a, b, c, d\}$: bukan, it merges $\{a\}$ with $\{b, c, d\}$.
- $\{a, b, d, e\}$: bukan, it merges $\{a\}$, $\{e\}$ and $\{b, c, d\}$ minus $c$.

## Rubric Notes

Point weight printed in the source: Question 6, Mark 12.00 out of 12.00 (Correct).

Official correct answers (verbatim from the review):

- 1 vertex: $2$, 2 vertex: $0$, 3 vertex: $1$, 4 vertex: $0$, 5 vertex: $0$.
- Total: $3$ komponen terhubung kuat.
- $\{a\}$: merupakan komponen terhubung kuat. $\{c\}$: bukan. $\{b, c\}$: bukan. $\{b, e\}$: bukan. $\{a, b, c\}$: bukan. $\{a, b, e\}$: bukan. $\{a, b, c, d\}$: bukan. $\{a, b, d, e\}$: bukan.
