---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

15. Prove Theorem 6.2.5.

Theorem 6.2.5: If $W$ is a subspace of a real finite-dimensional inner product space $V$, then the orthogonal complement of $W^{\perp}$ is $W$, that is, $(W^{\perp})^{\perp} = W$.

## Hint

One inclusion is immediate. For the other, write $\mathbf{v} = \mathbf{w} + \mathbf{z}$ with $\mathbf{w} \in W$ and $\mathbf{z} \in W^{\perp}$, and show $\mathbf{z} = \mathbf{0}$.

## Solution

First, $W \subseteq (W^{\perp})^{\perp}$: if $\mathbf{w} \in W$, then $\langle \mathbf{w}, \mathbf{z}\rangle = 0$ for every $\mathbf{z} \in W^{\perp}$, which is exactly the definition of $\mathbf{w} \in (W^{\perp})^{\perp}$.

Conversely, let $\mathbf{v} \in (W^{\perp})^{\perp}$. Since $V$ is finite-dimensional, $V = W \oplus W^{\perp}$, so $\mathbf{v} = \mathbf{w} + \mathbf{z}$ with $\mathbf{w} \in W$ and $\mathbf{z} \in W^{\perp}$. Because $\mathbf{w} \in W \subseteq (W^{\perp})^{\perp}$, the vector $\mathbf{z} = \mathbf{v} - \mathbf{w}$ also lies in $(W^{\perp})^{\perp}$. Hence $\mathbf{z} \in W^{\perp} \cap (W^{\perp})^{\perp}$, so $\langle \mathbf{z}, \mathbf{z}\rangle = 0$ and therefore $\mathbf{z} = \mathbf{0}$. Thus $\mathbf{v} = \mathbf{w} \in W$, proving $(W^{\perp})^{\perp} \subseteq W$.
