---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q71"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 71
question_label: "Supp. #4"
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

4. Show that a subset of an antisymmetric relation is also antisymmetric.

## Hint

An antisymmetry violation in the subset is a pair of related elements in both directions, and it would already be a violation in the larger relation.

## Solution

Let $R$ be antisymmetric and let $S \subseteq R$. Suppose $(a, b) \in S$ and $(b, a) \in S$. Since $S \subseteq R$, both pairs belong to $R$, so $a = b$ by antisymmetry of $R$. Hence $S$ is antisymmetric.
