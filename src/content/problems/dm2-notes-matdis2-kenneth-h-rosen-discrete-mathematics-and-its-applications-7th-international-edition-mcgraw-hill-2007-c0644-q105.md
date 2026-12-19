---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q105"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 105
question_label: "Supp. #38"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. Let $R$ be a quasi-ordering and let $S$ be the relation on the set of equivalence classes of $R \cap R^{-1}$ such that $(C, D)$ belongs to $S$, where $C$ and $D$ are equivalence classes of $R$, if and only if there are elements $c$ of $C$ and $d$ of $D$ such that $(c, d)$ belongs to $R$. Show that $S$ is a partial ordering.

## Hint

First check that $S$ does not depend on the chosen representatives: elements of one class are mutually related in both directions, so they can be swapped inside $R$. Antisymmetry uses that two classes related both ways merge into one.

## Solution

Well defined: let $c, c' \in C$ and $d, d' \in D$ with $c \, R \, d$. Since $c' \, R \, c$ and $d \, R \, d'$ (the classes are classes of $R \cap R^{-1}$), transitivity gives $c' \, R \, c \, R \, d \, R \, d'$, so $c' \, R \, d'$. Hence membership of $(C, D)$ in $S$ is independent of the representatives.

Reflexive: for $c \in C$, $c \, R \, c$, so $(C, C) \in S$.

Antisymmetric: suppose $(C, D) \in S$ and $(D, C) \in S$, witnessed by $c \, R \, d$ and $d' \, R \, c'$ with $c, c' \in C$ and $d, d' \in D$. Then $d \, R \, d'$ and $c' \, R \, c$, so $d \, R \, d' \, R \, c' \, R \, c$, giving $d \, R \, c$. Together with $c \, R \, d$ this gives $(c, d) \in R \cap R^{-1}$, so $c$ and $d$ lie in the same class, $C = D$.

Transitive: if $(C, D)$ and $(D, E)$ are in $S$, witnessed by $c \, R \, d$ and $d' \, R \, e$, then $d \, R \, d'$ and hence $c \, R \, d \, R \, d' \, R \, e$, so $c \, R \, e$ and $(C, E) \in S$.

Therefore $S$ is a partial ordering.
