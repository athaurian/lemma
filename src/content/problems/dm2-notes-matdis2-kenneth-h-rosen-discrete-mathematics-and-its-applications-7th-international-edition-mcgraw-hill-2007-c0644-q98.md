---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q98"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 98
question_label: "Supp. #31"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

31. Show that every maximal chain in a finite poset $(S, \preceq)$ contains a minimal element of $S$. (A maximal chain is a chain that is not a subset of a larger chain.)

## Hint

A finite chain has a least element. If that element were not minimal in $S$, an element below it could be glued onto the chain, contradicting maximality.

## Solution

Let $C$ be a maximal chain in the finite poset $S$. Since $C$ is finite and totally ordered by $\preceq$, it has a least element $c$. By the setup $C$ is nonempty (the empty chain is contained in any singleton chain).

Suppose $c$ is not minimal in $S$. Then there is $s \in S$ with $s \prec c$. Every element of $C$ satisfies $c \preceq x$, hence $s \prec x$ for every $x \in C$. Therefore $C \cup \{s\}$ is a chain that strictly contains $C$, contradicting the maximality of $C$.

Hence $c$ is a minimal element of $S$ contained in $C$.
