---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q80"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 30–36 determine whether the given graph has a Hamilton circuit. If it does, find such a circuit. If it does not, give an argument to show why no such circuit exists.

![Graph of Exercise 35: a square a-b-e-c with d on the diagonal b-c](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q80-fig1.svg)

## Hint

$d$ has degree 2, so any Hamilton circuit would have to use both edges at $d$; follow the consequences.

## Solution

The vertex $d$ has degree 2 with neighbours $b$ and $c$, so every Hamilton circuit would contain both $\{d, b\}$ and $\{d, c\}$. At $c$ one circuit edge is then $\{c, d\}$, and the other must be $\{c, a\}$ or $\{c, e\}$.

- If $\{c, a\}$: then $a$ has used $\{a, c\}$ and must use $\{a, b\}$, so $b$ has used $\{b, d\}$ and $\{b, a\}$, leaving $e$ with only $\{e, c\}$ available - impossible.
- If $\{c, e\}$: then $e$ has used $\{e, c\}$ and must use $\{e, b\}$, so $b$ has used $\{b, d\}$ and $\{b, e\}$, leaving $a$ with only $\{a, c\}$ - impossible.

So there is no Hamilton circuit. There is a Hamilton path: $a, b, d, c, e$.
