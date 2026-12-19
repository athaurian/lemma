---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q73"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 73
question_label: "Supp. #6"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. Suppose that $R_1$ and $R_2$ are reflexive relations on a set $A$. Show that $R_1 \oplus R_2$ is irreflexive.

## Hint

The symmetric difference keeps exactly the pairs that belong to one of the two relations. For a loop $(a, a)$, both relations contain it.

## Solution

Since $R_1$ and $R_2$ are reflexive, $(a, a) \in R_1$ and $(a, a) \in R_2$ for every $a \in A$. A loop belongs to exactly one of the two relations in no case, so $(a, a) \notin R_1 \oplus R_2$. Hence $R_1 \oplus R_2$ is irreflexive.
