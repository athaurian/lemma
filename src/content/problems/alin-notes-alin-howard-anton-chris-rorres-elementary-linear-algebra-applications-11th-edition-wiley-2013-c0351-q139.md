---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q139.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, assume that $R^n$ has the Euclidean inner product.

29. (a) Let $W$ be the line in $R^2$ with equation $y = 2x$. Find an equation for $W^{\perp}$.

(b) Let $W$ be the plane in $R^3$ with equation $x - 2y - 3z = 0$. Find parametric equations for $W^{\perp}$.

## Hint

The orthogonal complement of a line in $R^2$ is the perpendicular line, and the orthogonal complement of a plane in $R^3$ is the line spanned by its normal vector.

## Solution

(a) The line $W$ has direction vector $(1, 2)$, so $W = \operatorname{span}\{(1, 2)\}$. A vector $(x, y)$ lies in $W^{\perp}$ exactly when
$$x + 2y = 0.$$
This is the equation of the perpendicular line through the origin.

(b) The plane $W$ has normal vector $n = (1, -2, -3)$, and $W^{\perp} = \operatorname{span}\{n\}$. Hence parametric equations are
$$x = t, \qquad y = -2t, \qquad z = -3t.$$
