---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q108"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 108
question_label: "Supp. #41"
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

A lattice $L$ is **bounded** if it has both an upper bound, denoted by 1, such that $x \preceq 1$ for all $x \in L$ and a lower bound, denoted by 0, such that $0 \preceq x$ for all $x \in L$.

41. Show that if $L$ is a bounded lattice with upper bound 1 and lower bound 0 then these properties hold for all elements $x \in L$.

a) $x \vee 1 = 1$

b) $x \wedge 1 = x$

c) $x \vee 0 = x$

d) $x \wedge 0 = 0$

## Hint

In a bounded lattice 1 is the greatest element and 0 is the least, so the join or meet of anything with them is just the larger or smaller element.

## Solution

a) $x \vee 1 = \operatorname{lub}(x, 1) = 1$, since $1$ is an upper bound of $x$ and of $1$, and every upper bound of $\{x, 1\}$ is above $1$.

b) $x \wedge 1 = \operatorname{glb}(x, 1) = x$, since $x \preceq 1$ means $x$ is the lower bound that is greatest.

c) $x \vee 0 = \operatorname{lub}(x, 0) = x$, since $0 \preceq x$ means $x$ is the least upper bound of $\{x, 0\}$.

d) $x \wedge 0 = \operatorname{glb}(x, 0) = 0$, since $0$ is a lower bound and every lower bound is below $0$.
