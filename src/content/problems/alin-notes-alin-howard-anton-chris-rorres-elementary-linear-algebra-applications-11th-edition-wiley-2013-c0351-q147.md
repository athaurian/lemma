---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 37
question_label: "37"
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

37. Let $V$ be an inner product space. Show that if $u$ and $v$ are orthogonal unit vectors in $V$, then $\|u - v\| = \sqrt{2}$.

## Hint

Expand $\|u - v\|^2 = \langle u - v, u - v\rangle$ using bilinearity, and use $\|u\| = \|v\| = 1$ and $\langle u, v\rangle = 0$.

## Solution

By the definition of the norm,
$$\|u - v\|^2 = \langle u - v, u - v\rangle = \langle u, u\rangle - 2\langle u, v\rangle + \langle v, v\rangle.$$
Since $u$ and $v$ are unit vectors, $\langle u, u\rangle = \|u\|^2 = 1$ and $\langle v, v\rangle = \|v\|^2 = 1$, and since they are orthogonal, $\langle u, v\rangle = 0$. Therefore
$$\|u - v\|^2 = 1 - 0 + 1 = 2,$$
and taking square roots gives $\|u - v\| = \sqrt{2}$.
