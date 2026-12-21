---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

12. Under what conditions will a diagonal matrix be orthogonal?

## Hint

For a diagonal matrix $D$, $D^TD$ is the diagonal matrix of squared entries.

## Solution

Let $D = \operatorname{diag}(d_1, \dots, d_n)$. Then $D^TD = \operatorname{diag}(d_1^2, \dots, d_n^2)$, which equals $I$ exactly when $d_i^2 = 1$ for every $i$. Thus a diagonal matrix is orthogonal if and only if every diagonal entry is $1$ or $-1$.
