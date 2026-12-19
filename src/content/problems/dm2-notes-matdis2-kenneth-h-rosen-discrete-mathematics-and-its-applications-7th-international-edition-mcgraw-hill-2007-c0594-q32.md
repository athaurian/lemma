---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q32"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 32
question_label: "Exercise 32"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation $\{(1,2), (1,3), (2,3), (2,4), (3,1)\}$ and let $S$ be the relation $\{(2,1), (3,1), (3,2), (4,2)\}$. Find $S \circ R$.

## Hint

$(a,c) \in S \circ R$ exactly when there is some $b$ with $(a,b) \in R$ and $(b,c) \in S$.

## Solution

For each pair $(a,b) \in R$, find all $c$ with $(b,c) \in S$:

- $(1,2)$: since $(2,1) \in S$, add $(1,1)$.
- $(1,3)$: since $(3,1), (3,2) \in S$, add $(1,1), (1,2)$.
- $(2,3)$: add $(2,1), (2,2)$.
- $(2,4)$: since $(4,2) \in S$, add $(2,2)$.
- $(3,1)$: no pair in $S$ begins with $1$.

So

$$S \circ R = \{(1,1), (1,2), (2,1), (2,2)\}.$$