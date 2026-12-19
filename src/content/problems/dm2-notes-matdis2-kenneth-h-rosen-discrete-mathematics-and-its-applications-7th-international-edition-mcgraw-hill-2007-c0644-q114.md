---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q114"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 114
question_label: "Supp. #47"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

47. Show that the lattice $(\mathcal{P}(S), \subseteq)$ where $\mathcal{P}(S)$ is the power set of a finite set $S$ is complemented.

## Hint

The natural complement of a subset is its set difference from $S$, since a set and its complement cover $S$ and are disjoint.

## Solution

For $A \subseteq S$ take $B = S \setminus A$. Then

$$A \vee B = A \cup (S \setminus A) = S = 1, \qquad A \wedge B = A \cap (S \setminus A) = \emptyset = 0.$$

So every element has a complement (its unique complement, in fact), and the lattice is complemented.
