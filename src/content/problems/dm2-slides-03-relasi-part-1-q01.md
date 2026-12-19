---
id: "dm2-slides-03-relasi-part-1-q01"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi (Part 1)"
paper_slug: "dm2-slides-03-relasi-part-1"
question_number: 1
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-1-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 1.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no point weights."
---

## Problem

Misalkan $A = \{2,3,4\}$ dan $B = \{a,b\}$, maka $A \times B = \{(2,a),(2,b),(3,a),(3,b),(4,a),(4,b)\}$.

Apakah $A \times B = B \times A$?

## Hint

List the ordered pairs of $B \times A$ and compare the two sets element by element. Two sets are equal only when they contain exactly the same elements.

## Solution

$$A \times B = \{(2,a),(2,b),(3,a),(3,b),(4,a),(4,b)\}$$

$$B \times A = \{(a,2),(a,3),(a,4),(b,2),(b,3),(b,4)\}$$

The pair $(2,a)$ belongs to $A \times B$, but every element of $B \times A$ has its first coordinate in $B = \{a,b\}$, so $(2,a) \notin B \times A$.

Therefore $A \times B \neq B \times A$, that is, the Cartesian product is not commutative.
