---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q43"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 43
question_label: "9.6 #43"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q43.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

43. Determine whether the posets with these Hasse diagrams are lattices.

a)

![Hasse diagram a of Exercise 43: eight elements a to g, with a diamond body and vertical chains](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q43-fig1.svg)

b)

![Hasse diagram b of Exercise 43: eight elements a to h, with two crossed diagonals](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q43-fig2.svg)

c)

![Hasse diagram c of Exercise 43: nine elements a to i, with one long diagonal from b to g](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q43-fig3.svg)

## Hint

A poset is a lattice when every pair of elements has both a least upper bound and a greatest lower bound. Look for a pair with two upper bounds that are incomparable, since then no least upper bound exists.

## Solution

a) It is a lattice. Every pair of elements has a least upper bound and a greatest lower bound. For instance, $\{d, e\}$ has least upper bound $f$ and greatest lower bound $b$, and $\{b, c\}$ has least upper bound $e$ and greatest lower bound $a$.

b) It is not a lattice. The elements $b$ and $c$ have upper bounds $f$, $g$, and $h$, but $f$ and $g$ are incomparable, so no least upper bound exists.

c) It is a lattice. The diagonal from $b$ to $g$ does not spoil the bounds: for example $\{d, e\}$ has least upper bound $h$ and greatest lower bound $a$, and $\{b, c\}$ has least upper bound $g$ and greatest lower bound $a$.
