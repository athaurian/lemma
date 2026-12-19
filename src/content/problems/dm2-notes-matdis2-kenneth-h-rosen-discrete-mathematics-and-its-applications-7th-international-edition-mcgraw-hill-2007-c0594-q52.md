---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q52"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 52
question_label: "Exercise 52"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the relation $R$ on a set $A$ is antisymmetric if and only if $R \cap R^{-1}$ is a subset of the diagonal relation $\Delta = \{(a,a) \mid a \in A\}$.

## Hint

$(a,b) \in R \cap R^{-1}$ exactly when both $(a,b)$ and $(b,a)$ belong to $R$.

## Solution

Suppose $R$ is antisymmetric and $(a,b) \in R \cap R^{-1}$. Then $(a,b) \in R$ and $(b,a) \in R$, so antisymmetry gives $a = b$, that is, $(a,b) \in \Delta$. Hence $R \cap R^{-1} \subseteq \Delta$.

Conversely, suppose $R \cap R^{-1} \subseteq \Delta$ and that $(a,b) \in R$ and $(b,a) \in R$. Then $(a,b) \in R^{-1}$ as well, so $(a,b) \in R \cap R^{-1} \subseteq \Delta$, which means $a = b$. Hence $R$ is antisymmetric.