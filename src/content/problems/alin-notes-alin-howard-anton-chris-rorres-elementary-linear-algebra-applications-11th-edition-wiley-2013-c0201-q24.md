---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 191)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{u}$ be any vector in a vector space $V$. Give a step-by-step proof of the stated result using Exercises 21 and 22 as models for your presentation.

24. $-\mathbf{u} = (-1)\mathbf{u}$

## Hint

Show $\mathbf{u} + (-1)\mathbf{u} = \mathbf{0}$ and use the uniqueness of the additive inverse.

## Solution

Compute
$$\mathbf{u} + (-1)\mathbf{u} = 1\mathbf{u} + (-1)\mathbf{u} \quad \text{(Axiom 10)}$$
$$= \big(1 + (-1)\big)\mathbf{u} \quad \text{(Axiom 8)}$$
$$= 0\mathbf{u} \quad \text{(property of real numbers)}$$
$$= \mathbf{0} \quad \text{(Exercise 23).}$$
Thus $(-1)\mathbf{u}$ is a vector that added to $\mathbf{u}$ gives $\mathbf{0}$. By Axiom 5 the vector $-\mathbf{u}$ has the same property, and the additive inverse is unique: if $\mathbf{u} + \mathbf{x} = \mathbf{0}$, then
$$\mathbf{x} = \mathbf{x} + \mathbf{0} = \mathbf{x} + (\mathbf{u} + (-\mathbf{u})) = (\mathbf{x} + \mathbf{u}) + (-\mathbf{u}) = \mathbf{0} + (-\mathbf{u}) = -\mathbf{u}.$$
Hence $(-1)\mathbf{u} = -\mathbf{u}$.
