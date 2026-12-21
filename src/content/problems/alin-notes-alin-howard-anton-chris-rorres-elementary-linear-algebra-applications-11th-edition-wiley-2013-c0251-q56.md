---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 56
question_label: "4.8 Exercise 25"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q56.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Example 6 of Section 3.4 we showed that the row space and the null space of the matrix

$$A = \begin{bmatrix} 1 & 3 & -2 & 0 & 2 & 0 \\ 2 & 6 & -5 & -2 & 4 & -3 \\ 0 & 0 & 5 & 10 & 0 & 15 \\ 2 & 6 & 0 & 8 & 4 & 18 \end{bmatrix}$$

are orthogonal complements in $\mathbb{R}^6$, as guaranteed by part (a) of Theorem 4.8.7. Show that null space of $A^T$ and the column space of $A$ are orthogonal complements in $\mathbb{R}^4$, as guaranteed by part (b) of Theorem 4.8.7. [Suggestion: Show that each column vector of $A$ is orthogonal to each vector in a basis for the null space of $A^T$.]

## Hint

Find a basis of the null space of $A^T$, then dot it with each column of $A$. Finish by comparing dimensions.

## Solution

The reduced row echelon form of $A$ has rank 3, so $\operatorname{rank}(A) = 3$ and the column space of $A$ has dimension 3. For $A^T$, which is $6 \times 4$, the null space has dimension $4 - 3 = 1$, with basis $\{(-10, 5, 1, 0)\}$.

Each column of $A$ is orthogonal to $(-10, 5, 1, 0)$:

- $(1, 2, 0, 2)$: $-10 + 10 + 0 + 0 = 0$
- $(3, 6, 0, 6)$: $-30 + 30 + 0 + 0 = 0$
- $(-2, -5, 5, 0)$: $20 - 25 + 5 + 0 = 0$
- $(0, -2, 10, 8)$: $0 - 10 + 10 + 0 = 0$
- $(2, 4, 0, 4)$: $-20 + 20 + 0 + 0 = 0$
- $(0, -3, 15, 18)$: $0 - 15 + 15 + 0 = 0$

So the column space of $A$ is contained in the orthogonal complement of the null space of $A^T$. Both spaces have dimension 3 and 1 respectively, summing to 4, so they are orthogonal complements in $\mathbb{R}^4$.
