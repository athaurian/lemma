---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q33"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 33
question_label: "Exercise 33"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation on the set of people consisting of pairs $(a,b)$, where $a$ is a parent of $b$. Let $S$ be the relation on the set of people consisting of pairs $(a,b)$, where $a$ and $b$ are siblings (brothers or sisters). What are $S \circ R$ and $R \circ S$?

## Hint

Unfold the definition: $(a,c) \in S \circ R$ means there is a person $b$ with $(a,b) \in R$ and $(b,c) \in S$. Siblings share their parents.

## Solution

$S \circ R$: $(a,c) \in S \circ R$ iff there is a $b$ such that $a$ is a parent of $b$ and $b$ is a sibling of $c$. A sibling of $c$ has the same parents as $c$, so $a$ is a parent of $c$. Conversely, if $a$ is a parent of $c$ and $c$ has a sibling $b$, then $a$ is also a parent of $b$ and $(b,c) \in S$. Hence $S \circ R$ is the parent relation $R$ (up to children with no sibling).

$R \circ S$: $(a,c) \in R \circ S$ iff there is a $b$ such that $a$ is a sibling of $b$ and $b$ is a parent of $c$. That means $a$ is a brother or sister of a parent of $c$, that is, $a$ is an aunt or uncle of $c$.