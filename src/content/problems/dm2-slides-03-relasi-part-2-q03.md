---
id: "dm2-slides-03-relasi-part-2-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 3
question_label: "Slide 8 (a)"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Apakah penutup refleksif relasi $<$ pada $\mathbb{Z}$?

## Hint

The reflexive closure is $r(R) = R \cup I_{\mathbb{Z}}$. Compare "$x < y$ or $x = y$" with $x \le y$.

## Solution

For a relation $R$ on $\mathbb{Z}$, $r(R) = R \cup I_{\mathbb{Z}}$, where $I_{\mathbb{Z}} = \{(x,x) \mid x \in \mathbb{Z}\}$. With $R = \{(x,y) \mid x < y\}$:

$$r(<) = < \cup I_{\mathbb{Z}} = \{(x,y) \mid x < y \text{ atau } x = y\} = \{(x,y) \mid x \le y\} = \le.$$

So the reflexive closure of $<$ is $\le$. It adds exactly the pairs $(x,x)$, and a pair satisfies $x < y$ or $x = y$ exactly when $x \le y$.
