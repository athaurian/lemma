---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 48
question_label: "4.8 Exercise 17"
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

Suppose that $A$ is a $3 \times 3$ matrix whose null space is a line through the origin in 3-space. Can the row or column space of $A$ also be a line through the origin? Explain.

## Hint

Use rank-nullity: a one-dimensional null space forces a rank of 2. What do 2-dimensional subspaces of $\mathbb{R}^3$ look like?

## Solution

No. Since the null space is a line, $\operatorname{nullity}(A) = 1$, so by rank-nullity

$$\operatorname{rank}(A) = 3 - 1 = 2.$$

The row space and the column space both have dimension equal to the rank, so both are 2-dimensional subspaces of $\mathbb{R}^3$, that is, planes through the origin. Neither can be a line.
