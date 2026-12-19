---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q106"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 106
question_label: "Supp. #39"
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

Let $L$ be a lattice. Define the **meet** ($\wedge$) and **join** ($\vee$) operations by $x \wedge y = \operatorname{glb}(x, y)$ and $x \vee y = \operatorname{lub}(x, y)$.

39. Show that the following properties hold for all elements $x$, $y$, and $z$ of a lattice $L$.

a) $x \wedge y = y \wedge x$ and $x \vee y = y \vee x$ (commutative laws)

b) $(x \wedge y) \wedge z = x \wedge (y \wedge z)$ and $(x \vee y) \vee z = x \vee (y \vee z)$ (associative laws)

c) $x \wedge (x \vee y) = x$ and $x \vee (x \wedge y) = x$ (absorption laws)

d) $x \wedge x = x$ and $x \vee x = x$ (idempotent laws)

## Hint

Each law follows from the definition of greatest lower bound or least upper bound as an extremum. For the associative law, both sides are the greatest lower bound (or least upper bound) of the three-element set.

## Solution

a) The set $\{x, y\}$ equals $\{y, x\}$, so its greatest lower bound and least upper bound are unchanged: $x \wedge y = y \wedge x$ and $x \vee y = y \vee x$.

b) Let $m = (x \wedge y) \wedge z$. Since $x \wedge y$ is a lower bound of $x$ and $y$, $m$ is a lower bound of $x$, $y$, and $z$. If $w$ is any lower bound of $x, y, z$, then $w \le x \wedge y$ and $w \le z$, so $w \le m$. Hence $m = \operatorname{glb}\{x, y, z\}$, and by symmetry $x \wedge (y \wedge z) = \operatorname{glb}\{x, y, z\}$ as well. The proof for $\vee$ is dual, with upper bounds in place of lower bounds.

c) $x$ is a lower bound of $x$ and $x \vee y$ (since $x \le x \vee y$), and any lower bound $w$ of that set satisfies $w \le x$. Hence $x \wedge (x \vee y) = x$. Dually $x$ is an upper bound of $x$ and $x \wedge y$, and every upper bound $w$ satisfies $x \le w$, so $x \vee (x \wedge y) = x$.

d) $x$ is the greatest lower bound of $\{x, x\} = \{x\}$, so $x \wedge x = x$, and similarly $x \vee x = x$.
