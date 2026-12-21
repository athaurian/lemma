---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ and $B' = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ be bases for a vector space $V$. Let
$$P = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 1 & 4 \\ 0 & 1 & 2 \end{bmatrix}$$
be the transition matrix from $B'$ to $B$.

(a) Express $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ as linear combinations of $\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3$.

(b) Express $\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3$ as linear combinations of $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$.

## Hint

The transition matrix from $B'$ to $B$ has for its $j$-th column the coordinate vector of the $j$-th vector of $B'$ relative to $B$. For (b) use $P^{-1}$.

## Solution

(a) By definition of the transition matrix from $B'$ to $B$, $[\mathbf{x}]_B = P[\mathbf{x}]_{B'}$. Taking $\mathbf{x} = \mathbf{v}_j$, whose $B'$-coordinates are $\mathbf{e}_j$, the $j$-th column of $P$ gives $[\mathbf{v}_j]_B$:
$$\mathbf{v}_1 = 2\mathbf{u}_1 + \mathbf{u}_2, \qquad \mathbf{v}_2 = -\mathbf{u}_1 + \mathbf{u}_2 + \mathbf{u}_3, \qquad \mathbf{v}_3 = 3\mathbf{u}_1 + 4\mathbf{u}_2 + 2\mathbf{u}_3.$$

(b) Since $[\mathbf{x}]_{B'} = P^{-1}[\mathbf{x}]_B$ and
$$P^{-1} = \begin{bmatrix} -2 & 5 & -7 \\ -2 & 4 & -5 \\ 1 & -2 & 3 \end{bmatrix},$$
the columns of $P^{-1}$ give
$$\mathbf{u}_1 = -2\mathbf{v}_1 - 2\mathbf{v}_2 + \mathbf{v}_3, \qquad \mathbf{u}_2 = 5\mathbf{v}_1 + 4\mathbf{v}_2 - 2\mathbf{v}_3, \qquad \mathbf{u}_3 = -7\mathbf{v}_1 - 5\mathbf{v}_2 + 3\mathbf{v}_3.$$
