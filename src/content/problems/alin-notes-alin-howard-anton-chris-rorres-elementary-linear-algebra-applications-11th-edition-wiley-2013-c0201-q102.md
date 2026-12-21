---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 102
question_label: "30"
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

Use part (a) of Theorem 4.3.1 to prove part (b).

## Hint

Part (a) says a set containing $\mathbf{0}$ is dependent. Contrapositive: an independent set cannot contain $\mathbf{0}$.

## Solution

Theorem 4.3.1(b) says a set with exactly one vector is linearly independent if and only if that vector is not $\mathbf{0}$.

If the set is $\{\mathbf{v}\}$ with $\mathbf{v} = \mathbf{0}$, then part (a) (a finite set containing $\mathbf{0}$ is linearly dependent) shows it is dependent. Conversely, if $\mathbf{v} \neq \mathbf{0}$, then $c\mathbf{v} = \mathbf{0}$ implies $c = 0$, so $\{\mathbf{v}\}$ is linearly independent.
