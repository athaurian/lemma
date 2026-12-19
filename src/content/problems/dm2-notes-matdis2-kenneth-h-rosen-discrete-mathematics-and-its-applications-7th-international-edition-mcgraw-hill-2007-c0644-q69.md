---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q69"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 69
question_label: "Supp. #2"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q69.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Construct a relation on the set $\{a, b, c, d\}$ that is

a) reflexive, symmetric, but not transitive.

b) irreflexive, symmetric, and transitive.

c) irreflexive, antisymmetric, and not transitive.

d) reflexive, neither symmetric nor antisymmetric, and transitive.

e) neither reflexive, irreflexive, symmetric, antisymmetric, nor transitive.

## Hint

Work property by property and use tiny witnesses. For (b), notice that symmetry and transitivity together turn a two-cycle into loops. For (d), one two-way pair breaks antisymmetry and one one-way pair breaks symmetry at the same time.

## Solution

a) $\{(a,a), (b,b), (c,c), (d,d), (a,b), (b,a), (b,c), (c,b)\}$: reflexive and symmetric, but $(a,b)$ and $(b,c)$ are present while $(a,c)$ is not.

b) $\emptyset$, the empty relation, is irreflexive, symmetric, and transitive. It is the only example: if $x \, R \, y$ then symmetry gives $y \, R \, x$ and transitivity gives $x \, R \, x$, contradicting irreflexivity.

c) $\{(a,b), (b,c)\}$: irreflexive and antisymmetric, but $(a,b)$ and $(b,c)$ are present while $(a,c)$ is not.

d) $\{(a,a), (b,b), (c,c), (d,d), (a,b), (b,a), (b,c), (a,c)\}$: reflexive and transitive. It is not symmetric because $(b,c)$ is present and $(c,b)$ is not, and not antisymmetric because $(a,b)$ and $(b,a)$ are both present.

e) $\{(a,a), (a,b), (b,a), (b,c)\}$: not reflexive ($(b,b)$ is missing), not irreflexive ($(a,a)$ is present), not symmetric ($(b,c)$ has no reverse), not antisymmetric ($(a,b)$ and $(b,a)$ are present), and not transitive ($(a,b)$ and $(b,c)$ are present while $(a,c)$ is not).
