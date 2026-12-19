---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q84"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 84
question_label: "Supp. #17"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

17. Suppose that $R$ and $S$ are relations on a set $A$ with $R \subseteq S$ such that the closures of $R$ and $S$ with respect to a property $\mathbf{P}$ both exist. Show that the closure of $R$ with respect to $\mathbf{P}$ is a subset of the closure of $S$ with respect to $\mathbf{P}$.

## Hint

The closure of $S$ is a relation with property $\mathbf{P}$ that contains $S$, hence contains $R$. The closure of $R$ is contained in every such relation.

## Solution

Let $c(R)$ and $c(S)$ be the closures. Since $R \subseteq S \subseteq c(S)$ and $c(S)$ has property $\mathbf{P}$, $c(S)$ is a relation with property $\mathbf{P}$ containing $R$. By definition $c(R)$ is contained in every relation with property $\mathbf{P}$ that contains $R$, so $c(R) \subseteq c(S)$.
