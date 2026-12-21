---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 95
question_label: "23"
language: "en"
topics:
  - "vector-spaces"
  - "vectors-in-plane-and-space"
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

(a) In Example 1 we showed that the mutually orthogonal vectors $\mathbf{i}$, $\mathbf{j}$, and $\mathbf{k}$ form a linearly independent set of vectors in $\mathbb{R}^3$. Do you think that every set of three nonzero mutually orthogonal vectors in $\mathbb{R}^3$ is linearly independent? Justify your conclusion with a geometric argument.

(b) Justify your conclusion with an algebraic argument. [Hint: Use dot products.]

## Hint

Three mutually orthogonal nonzero vectors point in three perpendicular directions. Algebraically, dot the equation $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$ with each $\mathbf{v}_i$.

## Solution

(a) Yes. Three nonzero mutually orthogonal vectors in $\mathbb{R}^3$ point along three mutually perpendicular directions, so none of them lies in the plane determined by the other two. Hence none is a linear combination of the others, which means they are linearly independent.

(b) Suppose $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$ with $\mathbf{v}_i \cdot \mathbf{v}_j = 0$ for $i \neq j$ and $\mathbf{v}_i \neq \mathbf{0}$. Taking the dot product of both sides with $\mathbf{v}_1$ gives
$$c_1(\mathbf{v}_1 \cdot \mathbf{v}_1) + c_2(0) + c_3(0) = 0.$$
Since $\mathbf{v}_1 \cdot \mathbf{v}_1 = \|\mathbf{v}_1\|^2 \neq 0$, it follows that $c_1 = 0$. Dotting with $\mathbf{v}_2$ and $\mathbf{v}_3$ similarly gives $c_2 = 0$ and $c_3 = 0$. Therefore the vectors are linearly independent.
