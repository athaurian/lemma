---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 51-58, prove the stated result.

Theorem 1.4.1(c)

## Hint

Compare corresponding entries of the two sides.

## Solution

We prove A(BC)=(AB)C by showing that the two sides have the same $(i,j)$ entry.

$$((AB)C)_{ij}=\sum_k(AB)_{ik}c_{kj}=\sum_k\sum_l a_{il}b_{lk}c_{kj}=\sum_l a_{il}\sum_k b_{lk}c_{kj}=\sum_l a_{il}(BC)_{lj}=(A(BC))_{ij}.$$
