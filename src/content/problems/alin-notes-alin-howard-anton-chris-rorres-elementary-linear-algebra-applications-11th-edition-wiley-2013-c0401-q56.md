---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q56.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

20. Let $W$ be the intersection of the planes
$$x + y + z = 0 \quad \text{and} \quad x - y + z = 0$$
in $R^3$. Find an equation for $W^{\perp}$.

## Hint

Find a basis of $W$ first, then describe all vectors orthogonal to it.

## Solution

Adding the two equations gives $2x + 2z = 0$, so $z = -x$, and then the first equation gives $y = 0$. Hence
$$W = \{(x, 0, -x) : x \in R\} = \operatorname{span}\{(1, 0, -1)\}.$$
A vector $\mathbf{v} = (v_1, v_2, v_3)$ lies in $W^{\perp}$ exactly when $v_1 - v_3 = 0$. Thus $W^{\perp}$ is the plane
$$v_1 - v_3 = 0, \quad \text{or, in coordinates, } x - z = 0.$$
