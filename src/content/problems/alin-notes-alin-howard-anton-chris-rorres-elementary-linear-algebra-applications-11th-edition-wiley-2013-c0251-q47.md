---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 47
question_label: "4.8 Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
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

(a) Give an example of a $3 \times 3$ matrix whose column space is a plane through the origin in 3-space.

(b) What kind of geometric object is the null space of your matrix?

(c) What kind of geometric object is the row space of your matrix?

## Hint

A plane through the origin is the column space of a rank 2 matrix. For a $3 \times 3$ matrix, rank 2 forces the null space to be one-dimensional.

## Solution

**(a)** One example is

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

whose column space is the $xy$-plane, a plane through the origin.

**(b)** The null space of $A$ is the set of vectors $(0, 0, x_3)$, which is the $z$-axis, a line through the origin.

**(c)** The row space of $A$ is spanned by $(1, 0, 0)$ and $(0, 1, 0)$, so it is also the $xy$-plane, a plane through the origin.

More generally, for any $3 \times 3$ matrix of rank 2 the column and row spaces are planes and the null space is a line, by rank-nullity.
