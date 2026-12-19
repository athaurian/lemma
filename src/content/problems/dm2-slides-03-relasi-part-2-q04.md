---
id: "dm2-slides-03-relasi-part-2-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 4
question_label: "Slide 8 (b)"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide question with no printed answer. The deck prints no academic year, term, or point weights."
---

## Problem

Apakah penutup simetri relasi pada $\mathbb{Z}$ yang didefinisikan $R = \{(x, y) \mid x = 2y\}$?

## Hint

The symmetric closure is $s(R) = R \cup R^{-1}$, and $R^{-1}$ comes from reversing every pair.

## Solution

Let $R = \{(x,y) \in \mathbb{Z} \times \mathbb{Z} \mid x = 2y\}$. The inverse relation is

$$R^{-1} = \{(x,y) \mid (y,x) \in R\} = \{(x,y) \mid y = 2x\}.$$

$R$ is not symmetric, since $(2,1) \in R$ but $(1,2) \notin R$. The symmetric closure adds the reversed pairs:

$$s(R) = R \cup R^{-1} = \{(x,y) \mid x = 2y \text{ atau } y = 2x\} = \{(x,y) \mid x = 2y \text{ atau } x = y/2\}.$$
