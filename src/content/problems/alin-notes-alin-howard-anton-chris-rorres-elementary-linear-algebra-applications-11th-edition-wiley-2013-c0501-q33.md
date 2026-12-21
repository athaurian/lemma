---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q33.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ be a basis for a vector space $V$, and let $T : V \to V$ be a linear operator for which
$$[T]_B = \begin{bmatrix} -3 & 4 & 7 \\ 1 & 0 & -2 \\ 0 & 1 & 0 \end{bmatrix}.$$
Find $[T]_{B'}$, where $B' = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is the basis for $V$ defined by
$$\mathbf{v}_1 = \mathbf{u}_1, \qquad \mathbf{v}_2 = \mathbf{u}_1 + \mathbf{u}_2, \qquad \mathbf{v}_3 = \mathbf{u}_1 + \mathbf{u}_2 + \mathbf{u}_3.$$

## Hint

Use $[T]_{B'} = P^{-1}[T]_B P$, where $P$ is the transition matrix from $B'$ to $B$.

## Solution

The transition matrix from $B'$ to $B$ has columns $[\mathbf{v}_j]_B$:
$$P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}.$$
Then
$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} -4 & 0 & 9 \\ 1 & 0 & -2 \\ 0 & 1 & 1 \end{bmatrix}.$$
