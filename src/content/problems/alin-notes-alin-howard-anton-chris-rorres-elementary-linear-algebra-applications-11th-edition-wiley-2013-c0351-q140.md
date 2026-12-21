---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, assume that $R^n$ has the Euclidean inner product.

30. (a) Let $W$ be the $y$-axis in an $xyz$-coordinate system in $R^3$. Describe the subspace $W^{\perp}$.

(b) Let $W$ be the $yz$-plane of an $xyz$-coordinate system in $R^3$. Describe the subspace $W^{\perp}$.

## Hint

The $y$-axis is spanned by $(0, 1, 0)$ and the $yz$-plane is spanned by $(0, 1, 0)$ and $(0, 0, 1)$. Find all vectors orthogonal to those spanning vectors.

## Solution

(a) $W = \operatorname{span}\{(0, 1, 0)\}$. A vector $(x, y, z)$ is in $W^{\perp}$ exactly when $y = 0$, so
$$W^{\perp} = \{(x, 0, z) : x, z \in R\}$$
is the $xz$-plane.

(b) $W = \operatorname{span}\{(0, 1, 0), (0, 0, 1)\}$. A vector $(x, y, z)$ is in $W^{\perp}$ exactly when $y = 0$ and $z = 0$, so
$$W^{\perp} = \{(x, 0, 0) : x \in R\}$$
is the $x$-axis.
