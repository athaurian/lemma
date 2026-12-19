---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q109"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 109
question_label: "Supp. #42"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

42. Show that every finite lattice is bounded.

## Hint

Apply the result of Exercise 45: a nonempty finite subset of a lattice has a least upper bound and a greatest lower bound. Take the subset to be the whole lattice.

## Solution

Let $L$ be a finite lattice and consider the whole set $L$ as a subset of itself. It is finite and, when $L$ is nonempty, it has a least upper bound $\bigvee L$ and a greatest lower bound $\bigwedge L$ by Exercise 45.

The element $1 = \bigvee L$ satisfies $x \preceq 1$ for every $x \in L$, so it is an upper bound of $L$. The element $0 = \bigwedge L$ satisfies $0 \preceq x$ for every $x \in L$, so it is a lower bound of $L$. Hence $L$ is bounded.
