---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 2
question_label: "9.6 #2"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Which of these relations on $\{0, 1, 2, 3\}$ are partial orderings? Determine the properties of a partial ordering that the others lack.

a) $\{(0, 0), (2, 2), (3, 3)\}$

b) $\{(0, 0), (1, 1), (2, 0), (2, 2), (2, 3), (3, 3)\}$

c) $\{(0, 0), (1, 1), (1, 2), (2, 2), (3, 1), (3, 3)\}$

d) $\{(0, 0), (1, 1), (1, 2), (1, 3), (2, 0), (2, 2), (2, 3), (3, 0), (3, 3)\}$

e) $\{(0, 0), (0, 1), (0, 2), (0, 3), (1, 0), (1, 1), (1, 2), (1, 3), (2, 0), (2, 2), (3, 3)\}$

## Hint

Check reflexivity, antisymmetry, and transitivity one relation at a time. A relation that is missing a loop fails reflexivity, and a pair of entries in both directions breaks antisymmetry.

## Solution

a) Antisymmetric and transitive, but not reflexive: $(1, 1)$ is missing. Hence it is not a partial ordering.

b) Reflexive, antisymmetric, and transitive. This is a partial ordering.

c) Reflexive and antisymmetric, but not transitive: $(3, 1)$ and $(1, 2)$ are present while $(3, 2)$ is not. Hence it is not a partial ordering.

d) Reflexive and antisymmetric, but not transitive: $(1, 2)$ and $(2, 0)$ are present while $(1, 0)$ is not. Hence it is not a partial ordering.

e) Reflexive, but not antisymmetric because $(0, 1)$ and $(1, 0)$ are both present. It is also not transitive: $(2, 0)$ and $(0, 1)$ are present while $(2, 1)$ is not. Hence it is not a partial ordering.
