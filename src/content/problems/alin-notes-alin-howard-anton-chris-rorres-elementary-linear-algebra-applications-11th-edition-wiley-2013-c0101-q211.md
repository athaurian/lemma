---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q211"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(e)"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

The matrix of cofactors of $A$ is precisely $[\operatorname{adj}(A)]^{T}$.

## Hint

Recall the definition of the adjoint.

## Solution

By definition, $\operatorname{adj}(A)$ is the transpose of the matrix of cofactors: if $C$ is the matrix whose $(i,j)$ entry is the cofactor $C_{ij}$, then $\operatorname{adj}(A) = C^{T}$. Taking transposes gives $C = [\operatorname{adj}(A)]^{T}$, so the statement is true.
