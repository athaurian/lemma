---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 583 / book p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

6. For each of the following vertex matrices, use Theorem 10.5.2 to find all cliques in the corresponding directed graphs.

(a) $\begin{bmatrix} 0 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 & 1 \\ 1 & 0 & 0 & 0 & 1 \\ 1 & 0 & 1 & 1 & 0 \end{bmatrix}$

(b) $\begin{bmatrix} 0 & 1 & 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 & 1 & 0 \end{bmatrix}$

## Hint

Form the mutual matrix $S$ ($s_{ij} = 1$ when $m_{ij} = m_{ji} = 1$), compute $S^3$, and look at its diagonal: a vertex lies in a clique exactly when $(S^3)_{ii} \ne 0$. Then read the maximal mutually connected sets.

## Solution

(a) The mutual matrix is
$$S = \begin{bmatrix} 0 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 1 & 0 \end{bmatrix}, \qquad S^3 = \begin{bmatrix} 0 & 3 & 1 & 3 & 1 \\ 3 & 0 & 3 & 1 & 1 \\ 1 & 3 & 0 & 1 & 3 \\ 3 & 1 & 1 & 0 & 3 \\ 1 & 1 & 3 & 3 & 0 \end{bmatrix}.$$
Every diagonal entry of $S^3$ is zero, so by Theorem 10.5.2 there are no cliques.

(b) Here
$$S = \begin{bmatrix} 0 & 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 & 0 & 0 \end{bmatrix}, \qquad S^3 = \begin{bmatrix} 0 & 6 & 1 & 7 & 0 & 2 \\ 6 & 0 & 7 & 1 & 6 & 3 \\ 1 & 7 & 2 & 8 & 1 & 4 \\ 7 & 1 & 8 & 2 & 7 & 5 \\ 0 & 6 & 1 & 7 & 0 & 2 \\ 2 & 3 & 4 & 5 & 2 & 2 \end{bmatrix}.$$
The diagonal of $S^3$ has nonzero entries exactly at the vertices $P_3$, $P_4$, and $P_6$, so these belong to cliques. The mutually connected pairs among them are $P_3 \leftrightarrow P_4$, $P_3 \leftrightarrow P_6$, and $P_4 \leftrightarrow P_6$, and no other vertex is mutually connected to all of them. Hence the only clique is
$$\{P_3, P_4, P_6\}.$$
