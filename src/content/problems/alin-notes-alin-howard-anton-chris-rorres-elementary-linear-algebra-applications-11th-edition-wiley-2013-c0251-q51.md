---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 51
question_label: "4.8 Exercise 20"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be a $7 \times 6$ matrix such that $A\mathbf{x} = \mathbf{0}$ has only the trivial solution. Find the rank and nullity of $A$.

## Hint

Only the trivial solution means the null space is $\{\mathbf{0}\}$.

## Solution

$A\mathbf{x} = \mathbf{0}$ having only the trivial solution means $\operatorname{nullity}(A) = 0$. By rank-nullity with $n = 6$,

$$\operatorname{rank}(A) = 6 - 0 = 6.$$

So $\operatorname{rank}(A) = 6$ and $\operatorname{nullity}(A) = 0$ (the columns of $A$ are linearly independent and span a 6-dimensional subspace of $\mathbb{R}^7$).
