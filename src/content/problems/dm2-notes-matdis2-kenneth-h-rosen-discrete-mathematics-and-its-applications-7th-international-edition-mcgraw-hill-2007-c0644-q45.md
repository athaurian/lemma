---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q45"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 45
question_label: "9.6 #45"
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

45. Show that every nonempty finite subset of a lattice has a least upper bound and a greatest lower bound.

## Hint

Induct on the number of elements. A subset of $n + 1$ elements is a subset of $n$ elements together with one more element, and in a lattice the least upper bound of two elements always exists.

## Solution

Let $(L, \preceq)$ be a lattice. Induct on $|S|$ for a nonempty finite subset $S \subseteq L$.

Base case: if $S = \{x\}$, then $x$ is both the least upper bound and the greatest lower bound of $S$.

Inductive step: let $S = S' \cup \{x\}$ with $|S'| = n \ge 1$. By the induction hypothesis $S'$ has a least upper bound $u$ and a greatest lower bound $l$. Since $L$ is a lattice, $u \vee x = \operatorname{lub}(u, x)$ exists and is the least upper bound of $S$, and $l \wedge x = \operatorname{glb}(l, x)$ exists and is the greatest lower bound of $S$. Indeed, any upper bound of $S$ is an upper bound of $S'$ and of $x$, hence lies above $u$ and $x$, hence above $\operatorname{lub}(u,x)$, and similarly for lower bounds.

By induction every nonempty finite subset of $L$ has a least upper bound and a greatest lower bound.
