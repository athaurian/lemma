---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q154"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 154
question_label: "Exercise 27"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 25"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q152"
has_diagram: false
has_illegible: false
---

## Problem

Use Warshall's algorithm to find the transitive closures of the relations in Exercise 25.

## Hint

Warshall's algorithm updates $w_{ij} := w_{ij} \lor (w_{ik} \land w_{kj})$ for $k = 1, \dots, n$, so after step $k$ the entry $w_{ij}$ is $1$ exactly when a path from $i$ to $j$ exists whose interior vertices lie in $\{1, \dots, k\}$.

## Solution

Rows and columns are ordered $1, 2, 3, 4$. Start with $W_0 = M_R$ and, at step $k$, replace each entry by $w_{ij} := w_{ij} \lor (w_{ik} \land w_{kj})$. For part a) the successive matrices are

$$W_0 = \begin{pmatrix}0&1&0&0\\1&0&1&0\\0&0&0&1\\1&0&0&0\end{pmatrix}, \quad W_1 = \begin{pmatrix}0&1&0&0\\1&1&1&0\\0&0&0&1\\1&1&0&0\end{pmatrix}, \quad W_2 = \begin{pmatrix}1&1&1&0\\1&1&1&0\\0&0&0&1\\1&1&1&0\end{pmatrix},$$

$$W_3 = \begin{pmatrix}1&1&1&1\\1&1&1&1\\0&0&0&1\\1&1&1&1\end{pmatrix}, \quad W_4 = \begin{pmatrix}1&1&1&1\\1&1&1&1\\1&1&1&1\\1&1&1&1\end{pmatrix}.$$

For example, at $k = 1$ the edges $2 \to 1$ and $4 \to 1$ combine with $1 \to 2$ to add $2 \to 2$ and $4 \to 2$. The final matrices $W_4 = M_{R^{*}}$ for the other parts are

b) $\begin{pmatrix}0&0&0&0\\1&0&1&1\\1&0&1&1\\1&0&1&1\end{pmatrix}$, c) $\begin{pmatrix}0&1&1&1\\0&0&1&1\\0&0&0&1\\0&0&0&0\end{pmatrix}$, d) $\begin{pmatrix}1&1&1&1\\1&1&1&1\\1&1&1&1\\1&1&1&1\end{pmatrix}$.

These matrices encode the closures found in Exercise 25:

b) $\{(2, 1), (2, 3), (2, 4), (3, 1), (3, 3), (3, 4), (4, 1), (4, 3), (4, 4)\}$,

c) $\{(1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)\}$,

d) $\{1, 2, 3, 4\} \times \{1, 2, 3, 4\}$.
