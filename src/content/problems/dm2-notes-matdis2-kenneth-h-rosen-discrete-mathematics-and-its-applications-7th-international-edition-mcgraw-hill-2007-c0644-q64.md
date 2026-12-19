---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q64"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 64
question_label: "9.6 #64"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q64.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
references:
  - kind: problem
    label: "Exercise 27"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q27"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

64. Find all compatible total orderings for the poset with the Hasse diagram in Exercise 27.

## Hint

In the diagram of Exercise 27 the element $g$ lies above $a, b, c$ and below $d, e, f$. So any compatible ordering is a permutation of $\{a, b, c\}$, then $g$, then a permutation of $\{d, e, f\}$.

## Solution

The covering relation is $a \prec g$, $b \prec g$, $c \prec g$, $g \prec d$, $g \prec e$, $g \prec f$. Hence the compatible total orderings are exactly the sequences

$$(\pi(a, b, c),\ g,\ \sigma(d, e, f))$$

where $\pi$ is any of the 6 orderings of $\{a, b, c\}$ and $\sigma$ is any of the 6 orderings of $\{d, e, f\}$. There are $6 \cdot 6 = 36$ orderings in all, for example

$$a, b, c, g, d, e, f \quad \text{and} \quad c, a, b, g, f, d, e.$$
