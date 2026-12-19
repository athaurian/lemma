---
id: "dm2-slides-03-relasi-part-2-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 5
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
  - "The slide's transitivity step ends with 'x sefakultas dengan y' where z is intended. The solution uses the intended statement."
---

## Problem

Diberikan suatu himpunan $A = \{\text{mahasiswa UI}\}$ dan relasi $R = \{(x, y) \mid x, y \in A, x \text{ sefakultas dengan } y\}$.

Apakah $R$ merupakan relasi ekuivalen?

## Hint

A relation is an equivalence relation when it is reflexive, symmetric, and transitive. Check each property for "same faculty".

## Solution

Yes, $R$ is an equivalence relation.

- **Reflexive.** Every student $x$ is in the same faculty as $x$. Hence $x\,R\,x$.
- **Symmetric.** If $x$ and $y$ are in the same faculty, then $y$ and $x$ are in the same faculty, which gives $x\,R\,y \Rightarrow y\,R\,x$.
- **Transitive.** If $x\,R\,y$ and $y\,R\,z$, then $x$, $y$, and $z$ all belong to the faculty containing $y$, so $x\,R\,z$.

Since $R$ is reflexive, symmetric, and transitive, it is an equivalence relation. Each equivalence class is the set of students of one faculty.
