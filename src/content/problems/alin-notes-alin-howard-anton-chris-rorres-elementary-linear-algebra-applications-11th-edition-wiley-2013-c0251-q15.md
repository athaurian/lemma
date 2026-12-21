---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 15
question_label: "4.7 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 14–15, find a basis for the subspace of $\mathbb{R}^4$ that is spanned by the given vectors.

15. $(1, 1, 0, 0)$, $(0, 0, 1, 1)$, $(-2, 0, 2, 2)$, $(0, -3, 0, 3)$

## Hint

Stack the vectors as columns and compute the rank. If the rank equals the number of vectors, the vectors themselves form a basis.

## Solution

Stacking the vectors as columns gives a $4 \times 4$ matrix whose rank is 4, so the four vectors are linearly independent. They therefore form a basis of the subspace they span, which is all of $\mathbb{R}^4$:

$$\{(1, 1, 0, 0),\ (0, 0, 1, 1),\ (-2, 0, 2, 2),\ (0, -3, 0, 3)\}.$$
