---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q214"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

25. The equation $Ax + By = 0$ represents a line through the origin in $\mathbb{R}^2$ if $A$ and $B$ are not both zero. What does this equation represent in $\mathbb{R}^3$ if you think of it as $Ax + By + 0z = 0$? Explain.

## Hint

Which coordinate is unconstrained?

## Solution

In $\mathbb{R}^3$ the equation $Ax + By + 0z = 0$ constrains only $x$ and $y$: it is satisfied by $(x, y, z)$ exactly when $(x, y)$ lies on the line $Ax + By = 0$ in the $xy$-plane, with $z$ arbitrary.

So the solution set is $\{(x, y, z) : Ax + By = 0\}$, a plane through the origin that contains the $z$-axis (it is the vertical plane over the line $Ax + By = 0$). Its normal is $(A, B, 0)$.
