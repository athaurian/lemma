---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q110"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 110
question_label: "Supp. #43"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q110.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

43. Give an example of a lattice that is not distributive.

## Hint

A lattice is distributive when $x \vee (y \wedge z) = (x \vee y) \wedge (x \vee z)$ and the dual identity hold for all elements. The smallest non-distributive lattice is the diamond $M_3$, with three pairwise incomparable middle elements.

## Solution

Take $M_3 = \{0, a, b, c, 1\}$ with $0 \preceq x \preceq 1$ for every $x$ and $a, b, c$ pairwise incomparable. It is a lattice: the greatest lower bound of two distinct middle elements is 0 and their least upper bound is 1.

It is not distributive:
$$a \vee (b \wedge c) = a \vee 0 = a, \qquad (a \vee b) \wedge (a \vee c) = 1 \wedge 1 = 1,$$
and $a \neq 1$. Hence $M_3$ is a non-distributive lattice.
