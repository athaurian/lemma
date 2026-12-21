---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 44
question_label: "4.8 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T: \mathbb{R}^5 \to \mathbb{R}^3$ be the linear transformation defined by the formula

$$T(x_1, x_2, x_3, x_4, x_5) = (x_1 + x_2,\ x_2 + x_3 + x_4,\ x_4 + x_5).$$

(a) Find the rank of the standard matrix for $T$.

(b) Find the nullity of the standard matrix for $T$.

## Hint

Write the standard matrix and reduce it. Its columns are the images of $\mathbf{e}_1, \ldots, \mathbf{e}_5$.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 & 1 \end{bmatrix}.$$

The three rows are linearly independent (the first has a nonzero first entry, the second a nonzero second entry, the third a nonzero fourth entry), so $\operatorname{rank}(A) = 3$.

By rank-nullity, $\operatorname{nullity}(A) = 5 - 3 = 2$.
