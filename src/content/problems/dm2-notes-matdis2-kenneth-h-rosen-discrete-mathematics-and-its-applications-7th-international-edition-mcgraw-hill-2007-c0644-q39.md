---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q39"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 39
question_label: "9.6 #39"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

39. Suppose that $(S, \preceq_1)$ and $(T, \preceq_2)$ are posets. Show that $(S \times T, \preceq)$ is a poset where $(s, t) \preceq (u, v)$ if and only if $s \preceq_1 u$ and $t \preceq_2 v$.

## Hint

This is the product order, which compares both coordinates independently. Each axiom is checked coordinatewise.

## Solution

Reflexivity: $s \preceq_1 s$ and $t \preceq_2 t$, so $(s, t) \preceq (s, t)$.

Antisymmetry: if $(s, t) \preceq (u, v)$ and $(u, v) \preceq (s, t)$, then $s \preceq_1 u \preceq_1 s$ gives $s = u$, and $t \preceq_2 v \preceq_2 t$ gives $t = v$. Hence $(s, t) = (u, v)$.

Transitivity: if $(s, t) \preceq (u, v)$ and $(u, v) \preceq (w, z)$, then $s \preceq_1 u \preceq_1 w$ gives $s \preceq_1 w$, and $t \preceq_2 v \preceq_2 z$ gives $t \preceq_2 z$. Hence $(s, t) \preceq (w, z)$.

Therefore $(S \times T, \preceq)$ is a poset.
