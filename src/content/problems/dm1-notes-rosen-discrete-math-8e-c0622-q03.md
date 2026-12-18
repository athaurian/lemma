---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 3
question_label: "3"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q03.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 631)"
has_diagram: false
has_illegible: false
---

## Problem

3. For each of these relations on the set $\{1, 2, 3, 4\}$, decide whether it is reflexive, whether it is symmetric, whether it is antisymmetric, and whether it is transitive.

   a) $\{(2, 2), (2, 3), (2, 4), (3, 2), (3, 3), (3, 4)\}$

   b) $\{(1, 1), (1, 2), (2, 1), (2, 2), (3, 3), (4, 4)\}$

   c) $\{(2, 4), (4, 2)\}$

   d) $\{(1, 2), (2, 3), (3, 4)\}$

   e) $\{(1, 1), (2, 2), (3, 3), (4, 4)\}$

   f) $\{(1, 3), (1, 4), (2, 3), (2, 4), (3, 1), (3, 4)\}$

## Hint

Check each definition against the set $A = \{1, 2, 3, 4\}$. Reflexivity requires every $(a, a)$, symmetry requires $(b, a)$ for every $(a, b)$, antisymmetry forbids both $(a, b)$ and $(b, a)$ with $a \neq b$, and transitivity requires $(a, c)$ whenever $(a, b)$ and $(b, c)$ are present.

## Solution

| Relation | Reflexive | Symmetric | Antisymmetric | Transitive |
| --- | --- | --- | --- | --- |
| a) | no | no | no | yes |
| b) | yes | yes | no | yes |
| c) | no | yes | no | no |
| d) | no | no | yes | no |
| e) | yes | yes | yes | yes |
| f) | no | no | no | no |

Justifications for the non-obvious entries:

- a) is transitive. The only chains $(2, b), (b, c)$ and $(3, b), (b, c)$ with $b \in \{2, 3\}$ produce $(2, 2), (2, 3), (2, 4), (3, 2), (3, 3), (3, 4)$, all present. It is not reflexive ($(1, 1) \notin R$), not symmetric ($(2, 4) \in R$ but $(4, 2) \notin R$), and not antisymmetric ($(2, 3)$ and $(3, 2)$ are both in $R$).
- b) is not antisymmetric because $(1, 2)$ and $(2, 1)$ are both in $R$.
- c) is not transitive because $(2, 4), (4, 2) \in R$ but $(2, 2) \notin R$. It is symmetric and not antisymmetric.
- d) is antisymmetric but not transitive because $(1, 2), (2, 3) \in R$ while $(1, 3) \notin R$.
- e) is the identity relation, which has all four properties.
- f) is not transitive because $(3, 1), (1, 3) \in R$ while $(3, 3) \notin R$. It is not antisymmetric because $(1, 3)$ and $(3, 1)$ are both present.
