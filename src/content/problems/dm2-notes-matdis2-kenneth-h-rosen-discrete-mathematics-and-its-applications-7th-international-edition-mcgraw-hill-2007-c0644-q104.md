---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q104"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 104
question_label: "Supp. #37"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

37. Let $R$ be a quasi-ordering on a set $A$. Show that $R \cap R^{-1}$ is an equivalence relation.

## Hint

$R \cap R^{-1}$ contains exactly the pairs related in both directions. Reflexivity comes from $R$, and transitivity from $R$ applied to each direction.

## Solution

Reflexive: $(a, a) \in R$ since $R$ is reflexive, and $(a, a) \in R^{-1}$ as well, so $(a, a) \in R \cap R^{-1}$.

Symmetric: if $(a, b) \in R \cap R^{-1}$, then $(a, b) \in R$ and $(b, a) \in R$, which means $(b, a) \in R \cap R^{-1}$.

Transitive: if $(a, b)$ and $(b, c)$ are in $R \cap R^{-1}$, then $(a, b), (b, c) \in R$ give $(a, c) \in R$ by transitivity, and $(b, a), (c, b) \in R$ give $(c, a) \in R$. Hence $(a, c) \in R \cap R^{-1}$.
