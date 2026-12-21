---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ and $B$ are similar matrices, and if $B$ and $C$ are also similar matrices, then $A$ and $C$ are similar matrices.

## Hint

Compose the two similarity transformations.

## Solution

By hypothesis there are invertible matrices $P$ and $Q$ with
$$A = P^{-1}BP, \qquad B = Q^{-1}CQ.$$
Substituting,
$$A = P^{-1}(Q^{-1}CQ)P = (QP)^{-1}C(QP).$$
The product $QP$ is invertible, so $A$ and $C$ are similar. Similarity is therefore an equivalence relation on square matrices of each fixed size (it is also reflexive and symmetric).
