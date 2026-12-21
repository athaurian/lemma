---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 135
question_label: "4.10 Exercise 29"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Is a composition of one-to-one matrix transformations one-to-one? Justify your conclusion.

(b) Can the composition of a one-to-one matrix transformation and a matrix transformation that is not one-to-one be one-to-one? Account for both possible orders of composition and justify your conclusion.

## Hint

A matrix transformation is one-to-one exactly when its matrix is invertible. Look at kernels: $\ker(T_1) \subseteq \ker(T_2 \circ T_1)$.

## Solution

**(a)** Yes. If $T_1$ and $T_2$ are one-to-one, their matrices $A_1$ and $A_2$ are invertible. Then $(T_2 \circ T_1)$ is multiplication by $A_2A_1$, a product of invertible matrices, hence invertible, so $T_2 \circ T_1$ is one-to-one. Equivalently, if $(T_2 \circ T_1)(\mathbf{x}) = \mathbf{0}$ then $T_2(T_1\mathbf{x}) = \mathbf{0}$ forces $T_1\mathbf{x} = \mathbf{0}$ (as $T_2$ is one-to-one), which forces $\mathbf{x} = \mathbf{0}$.

**(b)** No, in either order. Suppose $S$ is one-to-one and $N$ is not one-to-one.

- For $S \circ N$: there is $\mathbf{x} \neq \mathbf{0}$ with $N\mathbf{x} = \mathbf{0}$, so $(S \circ N)(\mathbf{x}) = S(\mathbf{0}) = \mathbf{0}$, and $S \circ N$ is not one-to-one.
- For $N \circ S$: since $S$ is one-to-one and not $N$, there is $\mathbf{y} \neq \mathbf{0}$ with $N\mathbf{y} = \mathbf{0}$. Write $\mathbf{y} = S\mathbf{x}$ for $\mathbf{x} \neq \mathbf{0}$ (as $S$ is onto). Then $(N \circ S)(\mathbf{x}) = \mathbf{0}$, so $N \circ S$ is not one-to-one.

So a composition involving a factor that is not one-to-one is never one-to-one.
