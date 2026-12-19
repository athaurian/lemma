---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q46"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 46
question_label: "9.6 #46"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

46. Show that if the poset $(S, R)$ is a lattice then the dual poset $(S, R^{-1})$ is also a lattice.

## Hint

In the dual order every inequality is reversed, so least upper bounds become greatest lower bounds and vice versa. A lattice has both for every pair.

## Solution

Let $(S, R)$ be a lattice, with $x \preceq y$ meaning $(x, y) \in R$. In the dual poset $\preceq_{d}$ means $\preceq^{-1}$, that is, $x \preceq_{d} y$ iff $y \preceq x$.

Take $x, y \in S$. In $(S, R)$ the pair has a least upper bound $u$ and a greatest lower bound $l$. In the dual order $u$ is a lower bound of $\{x, y\}$: $u \preceq x$ and $u \preceq y$ become $x \preceq_d u$ and $y \preceq_d u$. Moreover every lower bound $z$ of $\{x,y\}$ in the dual is an upper bound in the original, so $u \preceq z$, that is, $z \preceq_d u$. Hence $u$ is the greatest lower bound of $\{x, y\}$ in the dual. Symmetrically, $l$ is the least upper bound of $\{x,y\}$ in the dual.

So every pair has both bounds in $(S, R^{-1})$, which is therefore a lattice.
