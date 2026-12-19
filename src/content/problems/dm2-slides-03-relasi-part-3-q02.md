---
id: "dm2-slides-03-relasi-part-3-q02"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi - Part 3"
paper_slug: "dm2-slides-03-relasi-part-3"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-3-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 3.pdf (pp. 17-22)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Contoh 2 prints only the subset poset. Building its Hasse diagram is the activity named by the heading, and the following slides carry it out step by step."
---

## Problem

Pembentukan Diagram Hasse

Contoh 2

Diberikan $(P(B), \subseteq)$, di mana

- $B = \{a, b, c\}$
- $P(B) = \{\emptyset, \{a\}, \{b\}, \{c\}, \{a, b\}, \{b, c\}, \{a, c\}, B\}$
- $\subseteq = \{(\emptyset, \emptyset), (\emptyset, \{a\}), \ldots, (\emptyset, B), (\{a\}, \{a\}), (\{a\}, \{a,b\}), (\{a\}, \{a,c\}), (\{a\}, B), (\{b\}, \{b\}), (\{b\}, \{a,b\}), (\{b\}, \{b,c\}), (\{b\}, B), (\{c\}, \{c\}), (\{c\}, \{a,c\}), (\{c\},\{b,c\}), (\{c\}, B), (\{a,b\}, \{a,b\}), (\{a,b\}, B), (\{a,c\}, \{a,c\}), (\{a,c\}, B), (\{b,c\}, \{b,c\}), (\{b,c\}, B), (B,B)\}$

## Hint

In the poset of subsets ordered by inclusion, $T$ covers $S$ exactly when $T$ adds one element to $S$. Lay out each subset above the subsets it contains.

## Solution

For $S \subset T$, the pair is covering exactly when $T = S \cup \{x\}$ for one element $x \in T \setminus S$. If $T \setminus S$ has two or more elements, choose $x \in T \setminus S$ and then $S \subset S \cup \{x\} \subset T$, so the edge is a shortcut.

The Hasse diagram levels are:

- Level 1: $\emptyset$.
- Level 2: $\{a\}, \{b\}, \{c\}$, each covering $\emptyset$.
- Level 3: $\{a, b\}$ covers $\{a\}$ and $\{b\}$, $\{a, c\}$ covers $\{a\}$ and $\{c\}$, and $\{b, c\}$ covers $\{b\}$ and $\{c\}$.
- Level 4: $B$ covers $\{a, b\}, \{a, c\}, \{b, c\}$.

The 12 covering pairs form the Boolean lattice on three elements:

![Hasse diagram of the Boolean lattice on {a, b, c}](/diagrams/dm2-slides-03-relasi-part-3-q02-fig1.svg)
