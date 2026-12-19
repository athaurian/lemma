---
id: "dm2-preclass-quiz-11-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-11"
question_number: 2
question_label: "2"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 11_ Attempt review.pdf (pp. 5-6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (15.00/15.00, overall grade 100.00/100.00). The two multi-select items print Mark 2.00 out of 2.00 each."
  - "The math is drawn as vector outlines rather than text, so every formula was read from 150-600 DPI page renders, cross-checked against the PDF structure tree alt text and the span dump."
  - "The filled-in values belong to the recorded attempt. They are left out of the statement and recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diketahui graf berarah $G = (V, E)$ dengan $V = \{a, b, c, d, e, f\}$ dan $E = \{e_1, e_2, e_3, e_4, e_5, e_6, e_7, e_8\}$.

Berikut adalah representasi matriks kehadiran (incidence matrix) dari graf $G$ (urutan verteks dan edge sesuai urutan pada $V$ dan $E$).

$$
\begin{bmatrix}
0 & 0 & 0 & 1 & 0 & 0 & 0 & -1 \\
0 & -1 & -1 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 1 & 0 & 0 & 0 & 1 & 0 \\
-1 & 0 & 0 & 0 & 0 & -1 & 0 & 1 \\
0 & 0 & 0 & 0 & -1 & 1 & -1 & 0 \\
1 & 1 & 0 & -1 & 0 & 0 & 0 & 0
\end{bmatrix}
$$

Tentukan jenis graf tersebut berdasarkan sifat keterhubungannya. $\square$

Jika arah edge diabaikan, berapa jumlah komponen terhubung pada graf $G$? $\square$

Berapa jumlah komponen terhubung kuat yang terdapat pada graf $G$? $\square$

Berapa jumlah vertex yang dimiliki oleh komponen terhubung kuat dengan vertex terbanyak? $\square$

Jika $H$ adalah subgraf $G$ yang terinduksi $\{d, e, f\}$, berapa jumlah edge yang ada pada $H$? $\square$

Pilih semua lintasan berikut yang valid pada graf $G$.

- $\{c, e, d, a\}$
- $\{a, f, b, c\}$
- $\{d, a, f, e\}$
- $\{e, d, f, a\}$
- $\{b, e, d, a\}$

Pilih semua sirkuit berikut yang valid pada graf $G$.

- $\{f, d, a, f\}$
- $\{d, f, b, e, d\}$
- $\{b, e, d, f, a, b\}$
- $\{e, d, a, f, b, e\}$
- $\{c, b, e, c\}$

## Hint

Turn the incidence matrix into a directed adjacency matrix, then check reachability in each direction. A strongly connected component is a maximal set of vertices that reach each other pairwise.

## Solution

Reading each column with the $+1$ entry as the tail and the $-1$ entry as the head gives the edges

$$f \to d,\quad f \to b,\quad c \to b,\quad a \to f,\quad b \to e,\quad e \to d,\quad c \to e,\quad d \to a.$$

Connectivity type. The underlying undirected graph is connected, so the graph is weakly connected.

Undirected components. Ignoring directions leaves one connected component.

Strong components. The vertices $a, f, d$ form the cycle $a \to f \to d \to a$, and $f \to b \to e \to d \to a \to f$ closes a cycle through $b$ and $e$, so $\{a, b, d, e, f\}$ is one component of size $5$. Nothing reaches $c$ from any other vertex, so $\{c\}$ is the second component. There are $2$ strongly connected components, the largest with $5$ vertices.

Induced subgraph on $\{d, e, f\}$. Among the edges with both ends in the set, only $f \to d$ and $e \to d$ remain, giving $2$ edges.

Paths. $\{c, e, d, a\}$ follows $c \to e \to d \to a$ and $\{b, e, d, a\}$ follows $b \to e \to d \to a$. The other options each contain a pair with no edge in that direction, for example $b \to c$ in $\{a, f, b, c\}$ and $d \to f$ in $\{e, d, f, a\}$.

Circuits. $\{f, d, a, f\}$ is the cycle $f \to d \to a \to f$ and $\{e, d, a, f, b, e\}$ is $e \to d \to a \to f \to b \to e$. In $\{d, f, b, e, d\}$ the first step $d \to f$ does not exist, and $\{c, b, e, c\}$ fails at $e \to c$.

## Rubric Notes

Point weight printed in the source: Question 2, Mark 15.00 out of 15.00 (Correct).

Official correct answers (verbatim from the review):

- Keterhubungan: Weakly connected.
- Jumlah komponen terhubung: $1$.
- Jumlah komponen terhubung kuat: $2$.
- Vertex pada komponen terbesar: $5$.
- Jumlah edge pada subgraf terinduksi $H$: $2$.
- Lintasan: $\{c, e, d, a\}$, $\{b, e, d, a\}$.
- Sirkuit: $\{f, d, a, f\}$, $\{e, d, a, f, b, e\}$.
