---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 146
question_label: "TF(a)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) If $V = \operatorname{span}\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$, then $\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$ is a basis for $V$.

## Hint

A spanning set may contain redundant vectors.

## Solution

**False.** The set may be linearly dependent. For example, $\mathbb{R}^2 = \operatorname{span}\{(1,0), (0,1), (1,1)\}$, but the three vectors are not a basis. A spanning set becomes a basis only after removing redundant vectors (Theorem 4.5.5a).
