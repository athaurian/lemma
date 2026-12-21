---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 104
question_label: "32"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Prove part (c) of Theorem 4.3.2.

## Hint

If one vector is a multiple of the other, write down a dependence. If neither is a multiple, $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$ forces a contradiction.

## Solution

Theorem 4.3.2(c): a set with exactly two vectors is linearly independent if and only if neither vector is a scalar multiple of the other.

If $\mathbf{v}_1 = k\mathbf{v}_2$, then $1\mathbf{v}_1 - k\mathbf{v}_2 = \mathbf{0}$ is a nontrivial dependence, and similarly if $\mathbf{v}_2 = k\mathbf{v}_1$. Conversely, suppose
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$$
with not both coefficients zero. If $c_1 \neq 0$, then $\mathbf{v}_2 = -(c_1/c_2)\mathbf{v}_1$ when $c_2 \neq 0$, or $\mathbf{v}_1 = \mathbf{0} = 0\cdot\mathbf{v}_2$ when $c_2 = 0$. Either way one vector is a multiple of the other. So if neither is a multiple, the only solution is $c_1 = c_2 = 0$ and the set is independent.
