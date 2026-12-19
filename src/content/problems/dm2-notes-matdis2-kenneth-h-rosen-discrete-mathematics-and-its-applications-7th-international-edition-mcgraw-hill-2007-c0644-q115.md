---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q115"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 115
question_label: "Supp. #48"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

48. Show that if $L$ is a finite distributive lattice, then an element of $L$ has at most one complement.

## Hint

Suppose $b$ and $b'$ are both complements of $a$. Use distributivity to expand $b \wedge (a \vee b')$ in two ways.

## Solution

Let $a \in L$ and suppose $b$ and $b'$ are complements of $a$, so

$$a \vee b = a \vee b' = 1, \qquad a \wedge b = a \wedge b' = 0.$$

Using distributivity and $b \wedge a = 0$,

$$b = b \wedge 1 = b \wedge (a \vee b') = (b \wedge a) \vee (b \wedge b') = 0 \vee (b \wedge b') = b \wedge b'.$$

Symmetrically $b' = b' \wedge b = b \wedge b'$. Hence $b = b'$, so $a$ has at most one complement.
