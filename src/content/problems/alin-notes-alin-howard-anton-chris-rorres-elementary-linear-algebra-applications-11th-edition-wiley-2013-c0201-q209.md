---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q209"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 209
question_label: "17"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A25, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2\}$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis that results when the linear transformation defined by
$$T(x_1, x_2) = (2x_1 + 3x_2, 5x_1 - x_2)$$
is applied to each vector in $S$. Find the transition matrix $P_{B \to S}$.

## Hint

Compute $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$: these are the $B$ vectors.

## Solution

$T(\mathbf{e}_1) = (2, 5)$ and $T(\mathbf{e}_2) = (3, -1)$, so $B = \{(2,5), (3,-1)\}$. The transition matrix to the standard basis has these as columns:
$$P_{B \to S} = \begin{bmatrix} 2 & 3 \\ 5 & -1 \end{bmatrix}.$$
This is exactly the standard matrix of $T$.

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 17. $\begin{bmatrix} 2 & 3 \\ 5 & -1 \end{bmatrix}$
