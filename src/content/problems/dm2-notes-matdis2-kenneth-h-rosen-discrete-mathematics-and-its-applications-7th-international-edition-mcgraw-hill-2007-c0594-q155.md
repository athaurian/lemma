---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q155"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 155
question_label: "Exercise 28"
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
    label: "Exercise 26"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q153"
has_diagram: false
has_illegible: false
---

## Problem

Use Warshall's algorithm to find the transitive closures of the relations in Exercise 26.

## Hint

Warshall's algorithm updates $w_{ij} := w_{ij} \lor (w_{ik} \land w_{kj})$ for $k = 1, \dots, n$, so after step $k$ the entry $w_{ij}$ is $1$ exactly when a path from $i$ to $j$ exists whose interior vertices lie in the first $k$ vertices.

## Solution

Rows and columns are ordered $a, b, c, d, e$. Start with $W_0 = M_R$ and, at step $k$, replace each entry by $w_{ij} := w_{ij} \lor (w_{ik} \land w_{kj})$. For part a) we start from

$$W_0 = \begin{pmatrix}0&0&1&0&0\\0&0&0&1&0\\1&0&0&0&0\\0&1&0&0&0\\0&0&0&1&0\end{pmatrix}, \quad W_5 = \begin{pmatrix}1&0&1&0&0\\0&1&0&1&0\\1&0&1&0&0\\0&1&0&1&0\\0&1&0&1&0\end{pmatrix}.$$

For example, at $k = 1$ the edge $c \to a$ combines with $a \to c$ to add $c \to c$, and later the cycle $b \leftrightarrow d$ fills the $b$ and $d$ entries. The final matrices $W_5 = M_{R^{*}}$ for the other parts are

b) $\begin{pmatrix}0&0&0&0&0\\0&1&1&0&1\\0&1&1&0&1\\1&0&0&0&0\\0&1&1&0&1\end{pmatrix}$, c) $\begin{pmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\end{pmatrix}$, d) $\begin{pmatrix}1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\\1&1&1&1&1\end{pmatrix}$.

These matrices encode the closures found in Exercise 26:

a) $\{(a, a), (a, c), (b, b), (b, d), (c, a), (c, c), (d, b), (d, d), (e, b), (e, d)\}$,

b) $\{(b, b), (b, c), (b, e), (c, b), (c, c), (c, e), (d, a), (e, b), (e, c), (e, e)\}$,

c) $\{a, b, c, d, e\} \times \{a, b, c, d, e\}$,

d) $\{a, b, c, d, e\} \times \{a, b, c, d, e\}$.
