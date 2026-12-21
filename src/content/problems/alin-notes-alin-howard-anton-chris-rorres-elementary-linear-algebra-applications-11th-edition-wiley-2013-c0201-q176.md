---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 176
question_label: "24"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 229)"
rubric_files: []
has_diagram: false
---

## Problem

Prove part (a) of Theorem 4.5.6.

## Hint

Take a maximal linearly independent subset of the subspace and use that $V$ is finite-dimensional.

## Solution

Theorem 4.5.6(a): if $W$ is a subspace of a finite-dimensional vector space $V$, then $W$ is finite-dimensional.

Proof. Since $V$ is finite-dimensional with dimension $n$, every linearly independent set in $V$ has at most $n$ vectors (Theorem 4.5.2a). Let $S$ be a linearly independent subset of $W$ with as many vectors as possible (such a maximal set exists because the sizes are bounded by $n$). If some $\mathbf{w} \in W$ were not in $\operatorname{span}(S)$, then $S \cup \{\mathbf{w}\}$ would still be linearly independent by the Plus/Minus Theorem (4.5.3a), contradicting maximality. Hence $S$ spans $W$, so $S$ is a finite basis of $W$ and $W$ is finite-dimensional.
