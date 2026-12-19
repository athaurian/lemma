---
id: "dm2-preclass-quiz-11-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-11"
question_number: 1
question_label: "1"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 11_ Attempt review.pdf (pp. 2-4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "The math is drawn as vector outlines rather than text, so every formula was read from 150-600 DPI page renders, cross-checked against the PDF structure tree alt text and the span dump."
  - "The filled-in values (matrix entries, dropdowns, numbers) belong to the recorded attempt. They are left out of the statement and recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan graf berarah $G = (V, E)$ dengan $V = \{a, b, c, d, e, f\}$ dan $E = \{e_1, e_2, e_3, e_4, e_5, e_6, e_7, e_8\}$.

matriks berikut merupakan incidence matrix dari graf $G$ dengnan urutan vertex dan edge sesuai dengan yang tertera pada himpunan $V$ dan $E$.

$$
\begin{bmatrix}
-1 & 0 & 0 & 1 & 0 & 0 & 1 & 0 \\
0 & 0 & 0 & -1 & -1 & 0 & 0 & 1 \\
0 & 0 & 1 & 0 & 1 & 0 & -1 & 0 \\
0 & 1 & 0 & 0 & 0 & 1 & 0 & 0 \\
1 & 0 & -1 & 0 & 0 & -1 & 0 & 0 \\
0 & -1 & 0 & 0 & 0 & 0 & 0 & -1
\end{bmatrix}
$$

$M_G$ adalah sebuah adjacency matrix yang merepresentasikan graf $G$. Lengkapi adjacency matrix $({M_G})^3$ berikut untuk menemukan banyaknya lintasan sepanjang 3 pada graf $G$.

$$
({M_G})^3 = \begin{array}{c|cccccc}
 & a & b & c & d & e & f \\
\hline
a & \square & \square & \square & \square & \square & \square \\
b & \square & \square & \square & \square & \square & \square \\
c & \square & \square & \square & \square & \square & \square \\
d & \square & \square & \square & \square & \square & \square \\
e & \square & \square & \square & \square & \square & \square \\
f & \square & \square & \square & \square & \square & \square
\end{array}
$$

Dengan demikian dapat disimpulkan bahwa terdapat $\square$ lintasan sepanjang 3 pada graf $G$.

Tentukan keterhubungan dari graf $G$: $\square$

Jika arah edge diabaikan, maka vertex connectivity dari graf $G$ adalah $\square$, sedangkan edge connectivitynya adalah $\square$.

Berapa banyak komponen terhubung kuat yang dimiliki oleh graf $G$? $\square$

Pilih semua lintasan yang benar terdapat pada graf $G$.

- $\{e, a, b, c\}$
- $\{c, e, d, f\}$
- $\{e, a, b, f\}$
- $\{a, b, f, d\}$
- $\{c, e, a, b\}$

Jika arah edge diabaikan, pilih semua sirkuit sederhana yang benar terdapat pada graf $G$.

- $\{d, e, c, a, e, d\}$
- $\{f, b, c, e, d, f\}$
- $\{e, c, a, b, c\}$
- $\{c, e, a, b, a, c\}$
- $\{e, d, f, b, c, e\}$

## Hint

Read each incidence column as one edge, then build the adjacency matrix from the edges. The $(i,j)$ entry of $M^3$ counts the walks of length 3 from $i$ to $j$, so summing all entries gives the total number of such walks.

## Solution

Each column of the incidence matrix is one edge. Reading the $+1$ entry as the tail and the $-1$ entry as the head, which is the convention that reproduces the printed cube exactly, the edges are

$$e \to a,\quad d \to f,\quad c \to e,\quad a \to b,\quad c \to b,\quad d \to e,\quad a \to c,\quad b \to f.$$

The adjacency matrix $M_G$ is therefore

$$
\begin{array}{c|cccccc}
 & a & b & c & d & e & f \\
\hline
a & 0 & 1 & 1 & 0 & 0 & 0 \\
b & 0 & 0 & 0 & 0 & 0 & 1 \\
c & 0 & 1 & 0 & 0 & 1 & 0 \\
d & 0 & 0 & 0 & 0 & 1 & 1 \\
e & 1 & 0 & 0 & 0 & 0 & 0 \\
f & 0 & 0 & 0 & 0 & 0 & 0
\end{array}
$$

Cubing it gives the matrix printed in the attempt review, whose entries sum to $9$:

$$
({M_G})^3 = \begin{array}{c|cccccc}
 & a & b & c & d & e & f \\
\hline
a & 1 & 0 & 0 & 0 & 0 & 1 \\
b & 0 & 0 & 0 & 0 & 0 & 0 \\
c & 0 & 1 & 1 & 0 & 0 & 0 \\
d & 0 & 1 & 1 & 0 & 0 & 0 \\
e & 0 & 1 & 0 & 0 & 1 & 1 \\
f & 0 & 0 & 0 & 0 & 0 & 0
\end{array}
$$

So there are $9$ walks of length 3.

Weak connectivity. Ignoring edge directions, the underlying graph is connected, so $G$ is weakly connected.

Vertex and edge connectivity. The underlying graph has no cut vertex, and removing $e$ and $f$ isolates $d$, so the vertex connectivity is $2$. Its minimum degree is $2$, and deleting the two edges $de$ and $df$ isolates $d$, so the edge connectivity is $2$ as well.

Strong components. The cycles $a \to c \to e \to a$ give one component $\{a, c, e\}$, and $b$, $d$, $f$ each form a singleton, so there are $4$ strongly connected components.

Walks. $\{e, a, b, f\}$ uses $e \to a$, $a \to b$, $b \to f$, and $\{c, e, a, b\}$ uses $c \to e$, $e \to a$, $a \to b$. The others fail on a missing edge: $\{e, a, b, c\}$ needs $b \to c$, $\{c, e, d, f\}$ needs $e \to d$, and $\{a, b, f, d\}$ needs $f \to d$, while the graph only has the opposite edges $c \to b$, $d \to e$ and $d \to f$.

Simple circuits. Ignoring directions, $\{f, b, c, e, d, f\}$ and $\{e, d, f, b, c, e\}$ are cycles with no repeated edge. The other options repeat an edge or a vertex, for example $\{d, e, c, a, e, d\}$ uses the edge $de$ twice.

## Rubric Notes

Point weight printed in the source: Question 1, Mark 15.00 out of 15.00 (Correct). The two multi-select items print Mark 2.00 out of 2.00 each.

Official correct answers (verbatim from the review):

- $({M_G})^3$ as printed above, hence $9$ lintasan sepanjang 3.
- Keterhubungan: Weakly connected.
- Vertex connectivity: $2$, edge connectivity: $2$.
- Banyak komponen terhubung kuat: $4$.
- Lintasan: $\{c, e, a, b\}$, $\{e, a, b, f\}$.
- Sirkuit sederhana: $\{e, d, f, b, c, e\}$, $\{f, b, c, e, d, f\}$.
