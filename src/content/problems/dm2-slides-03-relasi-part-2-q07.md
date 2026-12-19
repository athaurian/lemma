---
id: "dm2-slides-03-relasi-part-2-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 7
question_label: "Slide 16"
points: null
language: "id"
topics:
  - "relations"
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Sebutkan kelas-kelas ekuivalen yang ada pada relasi $\{(x, y) \mid x, y \in \mathbb{Z} \wedge x \equiv y \pmod{2}\}$.

## Hint

$x \equiv y \pmod{2}$ means $x$ and $y$ have the same parity. Separate the even and the odd integers.

## Solution

The relation relates exactly the integers with the same parity, and it is an equivalence relation (congruence modulo 2 is reflexive, symmetric, and transitive). The classes are:

- $[0] = \{0, \pm 2, \pm 4, \pm 6, \ldots\} = \{2k \mid k \in \mathbb{Z}\}$, the even integers.
- $[1] = \{\pm 1, \pm 3, \pm 5, \pm 7, \ldots\} = \{2k+1 \mid k \in \mathbb{Z}\}$, the odd integers.

These two classes are disjoint and their union is $\mathbb{Z}$, so $\mathbb{Z}$ has exactly two equivalence classes.
