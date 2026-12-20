---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 117)"
rubric_files: []
has_diagram: false
---

## Problem

A linear system whose coefficient matrix has a pivot position in every row must be consistent. Explain why this must be so.

## Hint

Count pivots against rows to bound the rank, then compare the rank of the coefficient matrix with that of the augmented matrix.

## Solution

Let the coefficient matrix $A$ be $m \times n$ with a pivot in every row. Each pivot sits in a different row, so there are $m$ pivots and $\operatorname{rank} A = m$.

The augmented matrix $[A \mid b]$ has the same $m$ rows, so $\operatorname{rank}[A \mid b] \le m$. Since $[A \mid b]$ contains $A$ as a submatrix, also $\operatorname{rank}[A \mid b] \ge \operatorname{rank} A = m$. Hence $\operatorname{rank}[A \mid b] = m = \operatorname{rank} A$, and by the consistency theorem the system is consistent.

In row-reduction terms, a pivot in every row means no row of the reduced augmented matrix can have all zeros in the coefficient part together with a nonzero constant, so no row of the form $\begin{bmatrix} 0 & \cdots & 0 & \mid & \text{nonzero} \end{bmatrix}$ can occur.
