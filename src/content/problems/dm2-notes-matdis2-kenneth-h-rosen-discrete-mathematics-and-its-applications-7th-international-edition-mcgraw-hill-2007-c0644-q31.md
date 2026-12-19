---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q31"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 31
question_label: "9.6 #31"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

31. Show that a finite poset can be reconstructed from its covering relation. [Hint: Show that the poset is the reflexive transitive closure of its covering relation.]

## Hint

One inclusion is immediate, since every covering pair belongs to the partial ordering and the ordering is reflexive and transitive. For the other, connect two related elements by repeatedly inserting intermediate elements.

## Solution

Let $(S, \preceq)$ be a finite poset and let $R$ be its covering relation. Every covering pair $(x, y)$ satisfies $x \prec y$, so $R \subseteq \,\preceq$, and since $\preceq$ is reflexive and transitive it contains the reflexive transitive closure $R^{*}$ of $R$.

For the converse, suppose $x \prec y$ with $x \neq y$. The interval $[x, y] = \{z \mid x \preceq z \preceq y\}$ is finite and nonempty, so it contains a chain $x = z_0 \prec z_1 \prec \cdots \prec z_k = y$ of maximal length, and consecutive elements of such a longest chain must be covering pairs (otherwise a longer chain exists). Hence $(x, y)$ belongs to the transitive closure of $R$, and the reflexive case gives the loops. Therefore $\preceq\, = R^{*}$, so the covering relation determines the poset.
