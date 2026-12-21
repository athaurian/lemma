---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 119
question_label: "4.10 Exercise 13"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, determine by inspection whether the stated matrix operator is one-to-one.

13. (a) The orthogonal projection onto the $x$-axis in $\mathbb{R}^2$. (b) The reflection about the $y$-axis in $\mathbb{R}^2$. (c) The reflection about the line $y = x$ in $\mathbb{R}^2$. (d) A contraction with factor $k > 0$ in $\mathbb{R}^2$.

## Hint

A matrix operator is one-to-one exactly when its standard matrix is invertible, that is, when its kernel is $\{\mathbf{0}\}$.

## Solution

**(a)** Not one-to-one. The projection kills the $y$-axis: $(0, 1) \mapsto (0, 0)$.

**(b)** One-to-one. Reflection about the $y$-axis is its own inverse.

**(c)** One-to-one. Reflection about $y = x$ is its own inverse.

**(d)** One-to-one. A contraction with $k > 0$ is multiplication by $kI_2$, which is invertible (its inverse is multiplication by $\tfrac{1}{k}I_2$).
