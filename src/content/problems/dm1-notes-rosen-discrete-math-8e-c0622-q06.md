---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 6
question_label: "6"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 631)"
has_diagram: false
has_illegible: false
---

## Problem

6. Determine whether the relation $R$ on the set of all real numbers is reflexive, symmetric, antisymmetric, and/or transitive, where $(x, y) \in R$ if and only if

   a) $x + y = 0$. b) $x = \pm y$.

   c) $x - y$ is a rational number.

   d) $x = 2y$. e) $xy \geq 0$.

   f) $xy = 0$. g) $x = 1$.

   h) $x = 1$ or $y = 1$.

## Hint

For each condition, test $(x, x)$, look for pairs that hold in both directions with $x \neq y$, and try to chain two pairs. Counterexamples usually come from $0$, from opposite signs, or from irrational numbers.

## Solution

| Condition | Reflexive | Symmetric | Antisymmetric | Transitive |
| --- | --- | --- | --- | --- |
| a) $x + y = 0$ | no | yes | no | no |
| b) $x = \pm y$ | yes | yes | no | yes |
| c) $x - y \in \mathbb{Q}$ | yes | yes | no | yes |
| d) $x = 2y$ | no | no | yes | no |
| e) $xy \geq 0$ | yes | yes | no | no |
| f) $xy = 0$ | no | yes | no | no |
| g) $x = 1$ | no | no | yes | yes |
| h) $x = 1$ or $y = 1$ | no | yes | no | no |

Witnesses:

- a) $(1, -1)$ and $(-1, 1)$ are both in $R$, so it is not antisymmetric. $(1, -1), (-1, 1) \in R$ but $(1, 1) \notin R$, so it is not transitive. It is symmetric since $x + y = y + x$.
- b) $x = \pm x$ holds. If $x = \pm y$ then $y = \pm x$, and $\pm$ signs chain, so it is transitive. It is not antisymmetric: $1 = -(-1)$.
- c) $x - x = 0 \in \mathbb{Q}$. Symmetric because $y - x = -(x - y)$. Transitive because the rationals are closed under addition. Not antisymmetric: $1 - 2 \in \mathbb{Q}$ in both directions.
- d) $x = 2x$ only for $x = 0$, so not reflexive. Not symmetric: $(2, 1) \in R$ but $(1, 2) \notin R$. Antisymmetric: $x = 2y$ and $y = 2x$ give $x = 4x$, so $x = y = 0$. Not transitive: $(4, 2), (2, 1) \in R$ but $(4, 1) \notin R$.
- e) $x^2 \geq 0$. Not antisymmetric: $(1, 2)$ and $(2, 1)$. Not transitive: $(1, 0), (0, -1) \in R$ but $(1, -1) \notin R$.
- f) $x^2 = 0$ only for $x = 0$, so not reflexive. Not antisymmetric: $(0, 1)$ and $(1, 0)$. Not transitive: $(1, 0), (0, 2) \in R$ but $(1, 2) \notin R$.
- g) Not reflexive ($2 \neq 1$) and not symmetric ($(1, 2) \in R$, $(2, 1) \notin R$). Antisymmetric: if $x = 1$ and $y = 1$ then $x = y$. Transitive: if $x = 1$ and $y = 1$ then $x = 1$ gives $(x, z) \in R$.
- h) Not reflexive ($2 \neq 1$ and $2 \neq 1$). Symmetric, since the condition is symmetric in $x, y$. Not antisymmetric: $(1, 2)$ and $(2, 1)$. Not transitive: $(2, 1), (1, 3) \in R$ but $(2, 3) \notin R$.
