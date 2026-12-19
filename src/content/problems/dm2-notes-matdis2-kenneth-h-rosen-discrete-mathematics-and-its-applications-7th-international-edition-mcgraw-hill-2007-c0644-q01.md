---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 1
question_label: "9.6 #1"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. Which of these relations on $\{0, 1, 2, 3\}$ are partial orderings? Determine the properties of a partial ordering that the others lack.

a) $\{(0, 0), (1, 1), (2, 2), (3, 3)\}$

b) $\{(0, 0), (1, 1), (2, 0), (2, 2), (2, 3), (3, 2), (3, 3)\}$

c) $\{(0, 0), (1, 1), (1, 2), (2, 2), (3, 3)\}$

d) $\{(0, 0), (1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3)\}$

e) $\{(0, 0), (0, 1), (0, 2), (1, 0), (1, 1), (1, 2), (2, 0), (2, 2), (3, 3)\}$

## Hint

A partial ordering is exactly a relation that is reflexive, antisymmetric, and transitive. Check the three properties on the finite set $\{0, 1, 2, 3\}$, and a single missing pair or a single two-way pair is enough to disqualify a relation.

## Solution

a) Reflexive (all four loops are present), antisymmetric (the only related distinct pairs go one way), and transitive (no two-step path lacks its shortcut). This is a partial ordering.

b) Reflexive, but not antisymmetric because $(2, 3)$ and $(3, 2)$ are both present with $2 \neq 3$. It is also not transitive: $(3, 2)$ and $(2, 0)$ are present but $(3, 0)$ is not.

c) Reflexive, antisymmetric, and transitive (the only two-step path is $1 \to 2$ composed with itself). This is a partial ordering.

d) Reflexive, antisymmetric, and transitive (the two-step path $1 \to 2 \to 3$ has its shortcut $(1, 3)$). This is a partial ordering.

e) Reflexive, but not antisymmetric because $(0, 1)$ and $(1, 0)$ are both present. It is also not transitive: $(2, 0)$ and $(0, 1)$ are present but $(2, 1)$ is not.
