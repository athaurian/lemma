---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 5
question_label: "9.6 #5"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Which of these are posets?

a) $(\mathbf{Z}, =)$

b) $(\mathbf{Z}, \neq)$

c) $(\mathbf{Z}, \ge)$

d) $(\mathbf{Z}, \nmid)$

## Hint

Test reflexivity first: a poset must relate every element to itself. Then look for a two-way pair to break antisymmetry and for a two-step chain without a shortcut to break transitivity.

## Solution

a) Yes. Equality is reflexive, antisymmetric, and transitive.

b) No. It is not reflexive ($n \neq n$ is false), not antisymmetric ($1 \neq 2$ and $2 \neq 1$), and not transitive ($1 \neq 2$ and $2 \neq 1$ but $1 = 1$).

c) Yes. $\ge$ on the integers is reflexive, antisymmetric, and transitive.

d) No. It is not reflexive, since $n \mid n$ for every $n$, and not antisymmetric, since $2 \nmid 3$ and $3 \nmid 2$. It is not transitive either: $2 \nmid 3$ and $3 \nmid 4$, but $2 \mid 4$.
