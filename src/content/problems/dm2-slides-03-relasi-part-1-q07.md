---
id: "dm2-slides-03-relasi-part-1-q07"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi (Part 1)"
paper_slug: "dm2-slides-03-relasi-part-1"
question_number: 7
question_label: "Slide 64"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 1.pdf (p. 64)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no point weights."
---

## Problem

Relasi "anak dari" tidak transitif. Mengapa?

## Hint

Transitivity would demand that if $a$ is a child of $b$ and $b$ is a child of $c$, then $a$ is a child of $c$. Look for a counterexample.

## Solution

Take three people such that $a$ is a child of $b$ and $b$ is a child of $c$. Then $a$ is a grandchild of $c$, not a child of $c$, so $(a,c)$ does not belong to the relation.

For a concrete instance, if Andi is a child of Budi and Budi is a child of Candra, then Andi is not a child of Candra. Therefore the relation "anak dari" is not transitive.
