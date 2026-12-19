---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 16
question_label: "9.6 #16"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q16.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

16. Let $S = \{1, 2, 3, 4\}$. With respect to the lexicographic order based on the usual “less than” relation,

a) find all pairs in $S \times S$ less than $(2, 3)$.

b) find all pairs in $S \times S$ greater than $(3, 1)$.

c) draw the Hasse diagram of the poset $(S \times S, \preccurlyeq)$.

## Hint

$(a, b) \prec (c, d)$ exactly when $a < c$, or $a = c$ and $b < d$. For the Hasse diagram, observe that any two pairs are comparable, so the poset is a chain.

## Solution

a) $(a, b) \prec (2, 3)$ means $a < 2$, or $a = 2$ and $b < 3$:

$$\{(1, 1), (1, 2), (1, 3), (1, 4), (2, 1), (2, 2)\}.$$

b) $(a, b) \succ (3, 1)$ means $a > 3$, or $a = 3$ and $b > 1$:

$$\{(3, 2), (3, 3), (3, 4), (4, 1), (4, 2), (4, 3), (4, 4)\}.$$

c) Any two pairs in $S \times S$ are comparable, so the lexicographic order is a total order and the Hasse diagram is a single chain of 16 elements:

$$(1,1) \prec (1,2) \prec (1,3) \prec (1,4) \prec (2,1) \prec \cdots \prec (4,3) \prec (4,4).$$
