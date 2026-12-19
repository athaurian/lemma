---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q72"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 72
question_label: "Supp. #5"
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

5. Let $R$ be a reflexive relation on a set $A$. Show that $R \subseteq R^2$.

## Hint

A pair $(a, b) \in R^2$ means that there is a $c$ with $(a, c) \in R$ and $(c, b) \in R$. Use $c = b$ and reflexivity.

## Solution

Let $(a, b) \in R$. Since $R$ is reflexive, $(b, b) \in R$. Therefore $(a, b)$ and $(b, b)$ are both in $R$, which gives $(a, b) \in R \circ R = R^2$. Hence $R \subseteq R^2$.
