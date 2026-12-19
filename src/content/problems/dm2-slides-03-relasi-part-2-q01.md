---
id: "dm2-slides-03-relasi-part-2-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 1
question_label: "Slide 3"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-2-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Diberikan relasi $R = \{(1,1), (2,3), (3,3)\}$ pada himpunan $A = \{1, 2, 3, 4\}$.

Apakah $R$ bersifat refleksif? Bagaimana membuat relasi $R$ menjadi refleksif?

## Hint

A relation on $A$ is reflexive when $(a,a) \in R$ for every $a \in A$. Find the elements of $A$ that are not related to themselves and add exactly those pairs.

## Solution

Check the diagonal pairs. $(1,1) \in R$ and $(3,3) \in R$, but $(2,2) \notin R$ and $(4,4) \notin R$, so $R$ is **not** reflexive.

To make $R$ reflexive, add the missing diagonal pairs $(2,2)$ and $(4,4)$. The result is

$$R' = R \cup \{(2,2), (4,4)\} = \{(1,1), (2,2), (2,3), (3,3), (4,4)\}.$$

This is the reflexive closure of $R$, written $r(R) = R \cup I_A$, where $I_A$ is the identity relation on $A$.
