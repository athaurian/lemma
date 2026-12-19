---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q89"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 89
question_label: "Supp. #22"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

22. Show that $\{(x, y) \mid x - y \in \mathbf{Q}\}$ is an equivalence relation on the set of real numbers, where $\mathbf{Q}$ denotes the set of rational numbers. What are $[1]$, $[\tfrac{1}{2}]$, and $[\pi]$?

## Hint

Use that 0 is rational, that the negative of a rational is rational, and that the sum of two rationals is rational. For the classes, $[x] = x + \mathbf{Q}$.

## Solution

Reflexive: $x - x = 0 \in \mathbf{Q}$. Symmetric: if $x - y \in \mathbf{Q}$ then $y - x = -(x - y) \in \mathbf{Q}$. Transitive: if $x - y \in \mathbf{Q}$ and $y - z \in \mathbf{Q}$ then $x - z = (x - y) + (y - z) \in \mathbf{Q}$.

The class of $x$ is $[x] = x + \mathbf{Q}$. Hence $[1] = \mathbf{Q}$ and $[\tfrac{1}{2}] = \mathbf{Q}$, since both 1 and $\tfrac12$ are rational, and $[\pi] = \pi + \mathbf{Q} = \{\pi + q \mid q \in \mathbf{Q}\}$.
