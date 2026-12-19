---
id: "dm2-slides-03-relasi-part-1-q06"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi (Part 1)"
paper_slug: "dm2-slides-03-relasi-part-1"
question_number: 6
question_label: "Slide 52"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-1-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 1.pdf (p. 52)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no point weights."
---

## Problem

Perhatikan himpunan $A = \{a,b,c,d\}$ dan relasi pada himpunan $A$, $\rho = \{(a,d),(b,c),(c,b),(d,d)\}$.

Relasi $\rho$ tidak refleksif dan tidak juga irrefleksif. Mengapa?

## Hint

Look at the diagonal pairs $(x,x)$ for every $x \in A$. Reflexivity requires all of them to be present, while irreflexivity requires none of them.

## Solution

- $\rho$ is not reflexive: $(a,a) \notin \rho$, $(b,b) \notin \rho$, and $(c,c) \notin \rho$, so it fails the requirement $(x,x) \in \rho$ for every $x \in A$.
- $\rho$ is not irreflexive: $(d,d) \in \rho$, so it fails the requirement $(x,x) \notin \rho$ for every $x \in A$.

Hence $\rho$ is neither reflexive nor irreflexive.
