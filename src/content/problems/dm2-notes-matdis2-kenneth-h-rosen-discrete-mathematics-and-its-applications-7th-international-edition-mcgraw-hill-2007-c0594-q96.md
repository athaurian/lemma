---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q96"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 96
question_label: "Exercise 5"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 617 / book p. 596)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How can the matrix representing a relation $R$ on a set $A$ be used to determine whether the relation is irreflexive?

## Hint

Irreflexive means that no element is related to itself, which concerns only the main diagonal of the matrix.

## Solution

$R$ is irreflexive exactly when $(a, a) \notin R$ for every $a \in A$. In the matrix $M_R$ the pair $(a, a)$ corresponds to the entry in row $a$ and column $a$, so $R$ is irreflexive exactly when every entry on the main diagonal of $M_R$ is $0$. To decide, read the diagonal: if all its entries are $0$ the relation is irreflexive, and a single $1$ on the diagonal, say at position $(a, a)$, witnesses $(a, a) \in R$ and rules irreflexivity out.
