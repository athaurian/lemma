---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

42. Let $\{v_1, v_2, \dots, v_r\}$ be a basis for an inner product space $V$. Prove that the zero vector is the only vector in $V$ that is orthogonal to all of the basis vectors.

## Hint

Write a vector $w$ orthogonal to all basis vectors as a linear combination of the basis, then compute $\langle w, w\rangle$.

## Solution

Let $w \in V$ be orthogonal to every basis vector, that is, $\langle w, v_i\rangle = 0$ for $i = 1, \dots, r$. Since $\{v_1, \dots, v_r\}$ is a basis, $w = c_1v_1 + \cdots + c_rv_r$ for some scalars $c_i$. Then, by linearity,
$$\langle w, w\rangle = \left\langle w, \sum_{i=1}^{r} c_iv_i\right\rangle = \sum_{i=1}^{r} c_i\langle w, v_i\rangle = 0.$$
By the positivity axiom, $\langle w, w\rangle = 0$ implies $w = 0$. Conversely, the zero vector is orthogonal to every vector, so it is orthogonal to all basis vectors. Hence the zero vector is the only such vector.
