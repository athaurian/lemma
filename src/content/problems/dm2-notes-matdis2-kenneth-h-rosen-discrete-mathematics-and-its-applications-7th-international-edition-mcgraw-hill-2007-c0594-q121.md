---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q121"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 121
question_label: "Exercise 30"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How can the directed graph of a relation $R$ on a finite set $A$ be used to determine whether a relation is irreflexive?

## Hint

Irreflexive means that no element is related to itself, which is exactly the absence of loops.

## Solution

$R$ is irreflexive exactly when $(a, a) \notin R$ for every $a \in A$. In the directed graph, the pair $(a, a)$ is precisely the loop at vertex $a$, so $R$ is irreflexive exactly when the graph has no loop at any vertex. Checking every vertex for a loop settles the question.
