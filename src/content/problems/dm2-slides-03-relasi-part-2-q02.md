---
id: "dm2-slides-03-relasi-part-2-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 2
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-2-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Jika $A = \{1, 2, 3, 4\}$ dan $R = \{(1,2), (2,3), (3,4)\}$ maka penutup refleksif, penutup simetri, dan penutup transitif dari $R$ adalah:

## Hint

Use $r(R) = R \cup I_A$, $s(R) = R \cup R^{-1}$, and build $R^{+}$ by adding composites of pairs until no new pair appears.

## Solution

With $A = \{1,2,3,4\}$ and $R = \{(1,2),(2,3),(3,4)\}$:

**Reflexive closure.** Adding the diagonal $I_A = \{(1,1),(2,2),(3,3),(4,4)\}$ gives

$$r(R) = R \cup I_A = \{(1,2),(2,3),(3,4),(1,1),(2,2),(3,3),(4,4)\}.$$

**Symmetric closure.** Adding the reversed pairs $R^{-1} = \{(2,1),(3,2),(4,3)\}$ gives

$$s(R) = R \cup R^{-1} = \{(1,2),(2,3),(3,4),(2,1),(3,2),(4,3)\}.$$

**Transitive closure.** The composites are $(1,2),(2,3) \Rightarrow (1,3)$, then $(2,3),(3,4) \Rightarrow (2,4)$, then $(1,3),(3,4) \Rightarrow (1,4)$, so

$$R^{+} = \{(1,2),(2,3),(3,4),(1,3),(2,4),(1,4)\}.$$

For completeness, $R^{*} = R^{+} \cup I_A = \{(1,2),(2,3),(3,4),(1,3),(2,4),(1,4),(1,1),(2,2),(3,3),(4,4)\}$.
