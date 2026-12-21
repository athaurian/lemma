---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : M_{22} \to M_{22}$ be the linear operator defined by
$$T(X) = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} X + X \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}.$$
Find the rank and nullity of $T$.

## Hint

Write $X = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and simplify.

## Solution

For $X = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$,
$$\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} X = \begin{bmatrix} a+c & b+d \\ 0 & 0 \end{bmatrix}, \qquad X \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} b & b \\ d & d \end{bmatrix},$$
so
$$T(X) = \begin{bmatrix} a+b+c & 2b+d \\ d & d \end{bmatrix}.$$
The kernel is found from $d = 0$, $2b + d = 0$, $a + b + c = 0$: $a = -c$, $b = 0$, $d = 0$, so
$$\ker(T) = \left\{ \begin{bmatrix} -c & 0 \\ c & 0 \end{bmatrix} : c \in R \right\} = \operatorname{span}\left\{ \begin{bmatrix} -1 & 0 \\ 1 & 0 \end{bmatrix} \right\}.$$
Hence $\operatorname{nullity}(T) = 1$ and, since $M_{22}$ has dimension 4, $\operatorname{rank}(T) = 4 - 1 = 3$.
