---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 97
question_label: "25"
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

Prove that if $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\}$ is a linearly independent set of vectors, then so is every nonempty subset of $S$.

## Hint

Set the coefficients of the omitted vectors equal to zero.

## Solution

Let $S' = \{\mathbf{v}_{i_1}, \ldots, \mathbf{v}_{i_k}\}$ be a nonempty subset of $S$ and suppose
$$c_{i_1}\mathbf{v}_{i_1} + \cdots + c_{i_k}\mathbf{v}_{i_k} = \mathbf{0}.$$
Assign coefficient $0$ to every vector of $S$ that is not in $S'$. This gives a linear combination of all the vectors of $S$ equal to $\mathbf{0}$, so by the linear independence of $S$ every coefficient is zero, in particular $c_{i_1} = \cdots = c_{i_k} = 0$. Hence $S'$ is linearly independent.
