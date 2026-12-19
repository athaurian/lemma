---
id: "dm2-preclass-quiz-11-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-11"
question_number: 5
question_label: "5"
points: 13
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 11_ Attempt review.pdf (pp. 13-14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (13.00/13.00, overall grade 100.00/100.00)."
  - "The matrix is drawn as vector outlines rather than text, so it was read from a 150 DPI render and cross-checked against the PDF structure tree alt text."
  - "The filled-in values belong to the recorded attempt. They are left out of the statement and recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan graf tidak berarah dalam representasi matriks ketetanggaan berikut.

$$
\begin{bmatrix}
0 & 1 & 0 & 0 & 0 & 0 & 0 \\
1 & 0 & 0 & 0 & 0 & 1 & 0 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 1 & 0 & 0 \\
0 & 0 & 0 & 1 & 0 & 0 & 1 \\
0 & 1 & 0 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 1 & 0 & 0
\end{bmatrix}
$$

Catatan: Urutan penulisan verteks pada matriks tersebut adalah $a$, $b$, $c$, $d$, $e$, $f$, $g$

Tentukan jumlah komponen terhubung pada graf tersebut (tulis angkanya saja) yang terdiri dari

- 1 vertex: $\square$
- 2 vertex: $\square$
- 3 vertex: $\square$
- 4 vertex: $\square$
- 5 vertex: $\square$
- 6 vertex: $\square$
- 7 vertex: $\square$

Dengan demikian, graf tersebut memiliki total sebanyak $\square$ komponen terhubung.

Tentukan apakah komponen berikut merupakan komponen terhubung pada graf tersebut.

- Komponen $\{a\}$: $\square$
- Komponen $\{c\}$: $\square$
- Komponen $\{b, f\}$: $\square$
- Komponen $\{c, d\}$: $\square$
- Komponen $\{a, b, f\}$: $\square$
- Komponen $\{d, e, g\}$: $\square$
- Komponen $\{a, b, c, f\}$: $\square$
- Komponen $\{c, d, e, f\}$: $\square$

## Hint

A symmetric adjacency matrix lists each undirected edge twice, once in row $u$ column $v$ and once in row $v$ column $u$. Read the edges off the upper triangle, then group the vertices into connected components.

## Solution

The nonzero entries above the diagonal give the edges $ab$, $bf$, $de$ and $eg$. The components are $\{a, b, f\}$, $\{c\}$ and $\{d, e, g\}$.

Counting by size, the graph has two components with $3$ vertices and one with $1$ vertex, so the answers are $1$ for 1 vertex, $0$ for 2 vertices, $2$ for 3 vertices, and $0$ for 4 to 7 vertices, with $3$ components in total.

Component checks:

- $\{a\}$: bukan komponen terhubung, because $a$ belongs to $\{a, b, f\}$.
- $\{c\}$: merupakan komponen terhubung, an isolated vertex.
- $\{b, f\}$: bukan, it is only part of $\{a, b, f\}$.
- $\{c, d\}$: bukan, $c$ and $d$ lie in different components.
- $\{a, b, f\}$: merupakan komponen terhubung.
- $\{d, e, g\}$: merupakan komponen terhubung.
- $\{a, b, c, f\}$: bukan, it merges a component with $c$ which is disconnected from it.
- $\{c, d, e, f\}$: bukan, it merges two components.

## Rubric Notes

Point weight printed in the source: Question 5, Mark 13.00 out of 13.00 (Correct).

Official correct answers (verbatim from the review):

- 1 vertex: $1$, 2 vertex: $0$, 3 vertex: $2$, 4 vertex: $0$, 5 vertex: $0$, 6 vertex: $0$, 7 vertex: $0$.
- Total: $3$ komponen terhubung.
- $\{a\}$: bukan komponen terhubung. $\{c\}$: merupakan komponen terhubung. $\{b, f\}$: bukan. $\{c, d\}$: bukan. $\{a, b, f\}$: merupakan. $\{d, e, g\}$: merupakan. $\{a, b, c, f\}$: bukan. $\{c, d, e, f\}$: bukan.
