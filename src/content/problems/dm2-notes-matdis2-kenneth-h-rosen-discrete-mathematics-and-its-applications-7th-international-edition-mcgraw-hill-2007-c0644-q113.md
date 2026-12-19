---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q113"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 113
question_label: "Supp. #46"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q113.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

46. Give an example of a finite lattice where at least one element has more than one complement and at least one element has no complement.

## Hint

A complement of $x$ is an element $y$ with $x \vee y = 1$ and $x \wedge y = 0$. In the diamond $M_3$ the middle elements have two complements each, and taking a product with a chain can destroy complements.

## Solution

Take $L = M_3 \times C_3$ where $M_3 = \{0, a, b, c, 1\}$ is the diamond and $C_3 = \{0, 1, 2\}$ is a chain, with the product order. The bounds are $(0, 0)$ and $(1, 2)$.

- The element $(a, 0)$ has two complements: $(b, 2)$ and $(c, 2)$. Indeed $a \vee b = a \vee c = 1$, $a \wedge b = a \wedge c = 0$, and $0 \vee 2 = 2$, $0 \wedge 2 = 0$.
- The element $(a, 1)$ has no complement. A complement $(y, j)$ would need $1 \vee j = 2$, so $j = 2$, and then $1 \wedge j = 1 \neq 0$.

Hence $L$ is a finite lattice with an element having more than one complement and an element having none.
