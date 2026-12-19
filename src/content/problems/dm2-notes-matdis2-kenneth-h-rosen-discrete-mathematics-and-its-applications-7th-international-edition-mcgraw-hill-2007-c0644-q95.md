---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q95"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 95
question_label: "Supp. #28"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q95.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
references:
  - kind: problem
    label: "Exercise 25"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q25"
  - kind: problem
    label: "Exercise 26"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q26"
  - kind: problem
    label: "Exercise 27"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q27"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

28. Find all chains in the posets with the Hasse diagrams shown in Exercises 25–27 in Section 9.6.

## Hint

A chain is a subset in which every two elements are comparable. In a Hasse diagram, a chain is a set of vertices all of which lie on one upward path.

## Solution

The empty set is trivially a chain in each poset, so only the nonempty chains are listed.

Exercise 25 (the order is $a \prec b$ with $b \prec c$ and $b \prec d$): 11 chains,
$$\{a\}, \{b\}, \{c\}, \{d\}, \{a,b\}, \{b,c\}, \{b,d\}, \{a,c\}, \{a,d\}, \{a,b,c\}, \{a,b,d\}.$$

Exercise 26 (the order is $a \prec b$, $a \prec c$, $b \prec d$, $b \prec e$, $c \prec d$): the 5 singletons, the 7 comparable pairs $\{a,b\}$, $\{a,c\}$, $\{a,d\}$, $\{a,e\}$, $\{b,d\}$, $\{b,e\}$, $\{c,d\}$, and the 3 triples $\{a,b,d\}$, $\{a,b,e\}$, $\{a,c,d\}$: 15 chains.

Exercise 27 (the order is $g$ above $a,b,c$ and below $d,e,f$): the 7 singletons, the 6 pairs $\{x,g\}$, $\{g,y\}$ with $x \in \{a,b,c\}$ and $y \in \{d,e,f\}$, the 9 pairs $\{x,y\}$, and the 9 triples $\{x,g,y\}$: 31 chains.
