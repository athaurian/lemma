---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 13
question_label: "Exercise 13"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 602 / book p. 581)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 5"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q05"
---

## Problem

Which relations in Exercise 5 are irreflexive?

## Hint

For each Web-page condition, decide whether a page must be related to itself, and whether it can never be.

## Solution

None of them is irreflexive.

- a) is reflexive: everyone who has visited page $a$ has visited page $a$.
- b) $(a,a) \in R$ exactly when page $a$ has no links, so $(a,a)$ does occur for some pages.
- c) $(a,a) \in R$ whenever page $a$ has at least one link.
- d) $(a,a) \in R$ whenever some page links to $a$.

Each relation therefore contains at least one diagonal pair, so none is irreflexive.