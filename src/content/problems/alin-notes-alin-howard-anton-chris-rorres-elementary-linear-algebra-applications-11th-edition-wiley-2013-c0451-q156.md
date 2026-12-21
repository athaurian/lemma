---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

17. Do you think that $\mathbb{R}^2$ is isomorphic to the $xy$-plane in $\mathbb{R}^3$? Justify your answer.

## Hint

The $xy$-plane is the subspace $\{(x, y, 0) : x, y \in \mathbb{R}\}$ of $\mathbb{R}^3$. Compare dimensions and find an explicit map.

## Solution

Yes. The $xy$-plane $W = \{(x, y, 0) : x, y \in \mathbb{R}\}$ is a subspace of $\mathbb{R}^3$ of dimension $2$, the same as $\dim(\mathbb{R}^2) = 2$, and two finite-dimensional spaces of the same dimension are isomorphic.

An explicit isomorphism is
$$T(x, y) = (x, y, 0),$$
which is linear, one-to-one ($T(x,y) = (0,0,0)$ forces $x = y = 0$) and onto $W$ (every $(x,y,0)$ is $T(x,y)$). Its inverse is $(x, y, 0) \mapsto (x, y)$.
