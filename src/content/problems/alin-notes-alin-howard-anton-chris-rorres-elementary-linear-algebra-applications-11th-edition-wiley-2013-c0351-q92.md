---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

Prove parts (c) and (d) of Theorem 6.1.1.

Theorem 6.1.1 states that if $\mathbf{u}$ and $\mathbf{v}$ are vectors in a real inner product space $V$, and if $k$ is a scalar, then:

(c) $d(\mathbf{u}, \mathbf{v}) = d(\mathbf{v}, \mathbf{u})$.

(d) $d(\mathbf{u}, \mathbf{v}) \ge 0$ with equality if and only if $\mathbf{u} = \mathbf{v}$.

## Hint

Use $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|$, expand the squared norm with the inner product axioms, and apply part (a) to the vector $\mathbf{u} - \mathbf{v}$.

## Solution

(c) By definition $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|$. Expanding the squared norm and using symmetry,

$$\|\mathbf{u} - \mathbf{v}\|^2 = \langle \mathbf{u} - \mathbf{v}, \mathbf{u} - \mathbf{v} \rangle = \langle \mathbf{u}, \mathbf{u} \rangle - 2\langle \mathbf{u}, \mathbf{v} \rangle + \langle \mathbf{v}, \mathbf{v} \rangle.$$

The right side is unchanged when $\mathbf{u}$ and $\mathbf{v}$ are interchanged, so $\|\mathbf{u} - \mathbf{v}\|^2 = \|\mathbf{v} - \mathbf{u}\|^2$. Both norms are nonnegative, hence $\|\mathbf{u} - \mathbf{v}\| = \|\mathbf{v} - \mathbf{u}\|$, that is, $d(\mathbf{u}, \mathbf{v}) = d(\mathbf{v}, \mathbf{u})$.

(d) By part (a) applied to the vector $\mathbf{u} - \mathbf{v}$, $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\| \ge 0$, with equality if and only if $\mathbf{u} - \mathbf{v} = \mathbf{0}$, that is, if and only if $\mathbf{u} = \mathbf{v}$.
