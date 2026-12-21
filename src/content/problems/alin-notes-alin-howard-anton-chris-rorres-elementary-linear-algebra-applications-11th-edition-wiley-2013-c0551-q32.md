---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 582 / book p. 568)"
rubric_files: []
has_diagram: false
---

## Problem

3. Let $M$ be the following vertex matrix of a directed graph:
$$\begin{bmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{bmatrix}.$$

(a) Draw a diagram of the directed graph.

(b) Use Theorem 10.5.1 to find the number of 1-, 2-, and 3-step connections from the vertex $P_1$ to the vertex $P_2$. Verify your answer by listing the various connections as in Example 3.

(c) Repeat part (b) for the 1-, 2-, and 3-step connections from $P_1$ to $P_4$.

## Hint

The number of $r$-step connections from $P_i$ to $P_j$ is the $(i,j)$ entry of $M^r$.

## Solution

(a) The rows say: $P_1 \to P_2, P_3, P_4$. $P_2 \to P_1$. $P_3 \to P_2, P_4$. $P_4 \to P_2, P_3$.

(b) The matrix powers are
$$M^2 = \begin{bmatrix} 1 & 2 & 1 & 1 \\ 0 & 1 & 1 & 1 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 0 & 1 \end{bmatrix}, \qquad M^3 = \begin{bmatrix} 2 & 3 & 2 & 2 \\ 1 & 2 & 1 & 1 \\ 1 & 2 & 1 & 2 \\ 1 & 2 & 2 & 1 \end{bmatrix}.$$
So from $P_1$ to $P_2$ there is $1$ one-step, $2$ two-step, and $3$ three-step connections. The paths are
- 1-step: $P_1 \to P_2$.
- 2-step: $P_1 \to P_3 \to P_2$ and $P_1 \to P_4 \to P_2$.
- 3-step: $P_1 \to P_2 \to P_1 \to P_2$, $P_1 \to P_3 \to P_4 \to P_2$, $P_1 \to P_4 \to P_3 \to P_2$.

(c) From $P_1$ to $P_4$: $1$ one-step, $1$ two-step, and $2$ three-step connections, namely
- 1-step: $P_1 \to P_4$.
- 2-step: $P_1 \to P_3 \to P_4$.
- 3-step: $P_1 \to P_2 \to P_1 \to P_4$ and $P_1 \to P_4 \to P_3 \to P_4$.
