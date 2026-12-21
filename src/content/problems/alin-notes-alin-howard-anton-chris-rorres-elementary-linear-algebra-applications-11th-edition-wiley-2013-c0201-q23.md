---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 23
question_label: "23"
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

23. $0\mathbf{u} = \mathbf{0}$

## Hint

Start from $0\mathbf{u} + 0\mathbf{u} = (0 + 0)\mathbf{u}$ and add the negative of $0\mathbf{u}$ to both sides.

## Solution

By Axiom 8 and the fact that $0 + 0 = 0$,
$$0\mathbf{u} + 0\mathbf{u} = (0 + 0)\mathbf{u} = 0\mathbf{u}.$$
Axiom 5 gives a vector $-(0\mathbf{u})$. Adding it to both sides,
$$\big(0\mathbf{u} + 0\mathbf{u}\big) + \big(-(0\mathbf{u})\big) = 0\mathbf{u} + \big(-(0\mathbf{u})\big).$$
By Axiom 3 the left side is $0\mathbf{u} + \big(0\mathbf{u} + (-(0\mathbf{u}))\big)$, and by Axiom 5 this is $0\mathbf{u} + \mathbf{0}$. The right side is $\mathbf{0}$ by Axiom 5. Hence, by Axiom 4,
$$0\mathbf{u} + \mathbf{0} = \mathbf{0} \quad \Longrightarrow \quad 0\mathbf{u} = \mathbf{0}.$$
