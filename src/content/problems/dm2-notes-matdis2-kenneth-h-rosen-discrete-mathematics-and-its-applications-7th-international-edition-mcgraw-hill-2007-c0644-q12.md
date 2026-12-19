---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 12
question_label: "9.6 #12"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

12. Let $(S, R)$ be a poset. Show that $(S, R^{-1})$ is also a poset, where $R^{-1}$ is the inverse of $R$. The poset $(S, R^{-1})$ is called the **dual** of $(S, R)$.

## Hint

Each poset axiom for $R^{-1}$ is the corresponding axiom for $R$ read with the pair reversed. Unwind $(a, b) \in R^{-1}$ as $(b, a) \in R$.

## Solution

By definition $(a, b) \in R^{-1}$ if and only if $(b, a) \in R$.

Reflexivity: $(a, a) \in R$ for every $a \in S$, hence $(a, a) \in R^{-1}$.

Antisymmetry: suppose $(a, b) \in R^{-1}$ and $(b, a) \in R^{-1}$. Then $(b, a) \in R$ and $(a, b) \in R$, so $a = b$ by antisymmetry of $R$.

Transitivity: suppose $(a, b) \in R^{-1}$ and $(b, c) \in R^{-1}$. Then $(c, b) \in R$ and $(b, a) \in R$, so $(c, a) \in R$, which gives $(a, c) \in R^{-1}$.

Hence $R^{-1}$ is reflexive, antisymmetric, and transitive, and $(S, R^{-1})$ is a poset.
