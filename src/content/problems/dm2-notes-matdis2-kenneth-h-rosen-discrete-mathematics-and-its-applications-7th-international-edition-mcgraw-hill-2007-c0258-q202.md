---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q202"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

52. Explain how to use the pairs found in Exercise 51 to add 4 and 7.

## Hint

Add the pairs componentwise and reduce each component, then look up the result.

## Solution

From the table, $4$ corresponds to $(1, 4)$ and $7$ corresponds to $(1, 2)$. Adding componentwise modulo the moduli,
$$(1, 4) + (1, 2) = (2 \bmod 3,\ 6 \bmod 5) = (2, 1).$$
Looking up $(2, 1)$ in the table gives $a = 11$, and indeed $4 + 7 = 11$. This works because $a \mapsto (a \bmod 3, a \bmod 5)$ preserves sums: the pair of a sum is the sum of the pairs, reduced componentwise.
