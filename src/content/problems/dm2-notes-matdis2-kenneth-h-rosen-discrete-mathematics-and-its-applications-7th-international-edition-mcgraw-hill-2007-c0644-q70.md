---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q70"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 70
question_label: "Supp. #3"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. Show that the relation $R$ on $\mathbf{Z} \times \mathbf{Z}$ defined by $(a, b) \, R \, (c, d)$ if and only if $a + d = b + c$ is an equivalence relation.

## Hint

The defining equation $a + d = b + c$ is equivalent to $a - b = c - d$, so the relation compares the difference of the coordinates. Check each axiom by rearranging the equation.

## Solution

Reflexive: $(a, b) \, R \, (a, b)$ because $a + b = b + a$.

Symmetric: if $a + d = b + c$, then $c + b = d + a$, that is, $(c, d) \, R \, (a, b)$.

Transitive: suppose $(a, b) \, R \, (c, d)$ and $(c, d) \, R \, (e, f)$, so $a + d = b + c$ and $c + f = d + e$. Adding the two equations gives $a + d + c + f = b + c + d + e$, and cancelling $c + d$ from both sides gives $a + f = b + e$, that is, $(a, b) \, R \, (e, f)$.

Hence $R$ is an equivalence relation. (Its classes are the pairs with a fixed value of $a - b$.)
