---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 7
question_label: "7"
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

7. Determine whether the relation $R$ on the set of all integers is reflexive, symmetric, antisymmetric, and/or transitive, where $(x, y) \in R$ if and only if

   a) $x \neq y$. b) $xy \geq 1$.

   c) $x = y + 1$ or $x = y - 1$.

   d) $x \equiv y \pmod 7$. e) $x$ is a multiple of $y$.

   f) $x$ and $y$ are both negative or both nonnegative.

   g) $x = y^2$. h) $x \geq y^2$.

## Hint

Work over $\mathbb{Z}$, not $\mathbb{R}$: integrality rules out some counterexamples that work for real numbers. For antisymmetry, solve the two inequalities or divisibility conditions simultaneously. For transitivity, chain the conditions and check whether the result is an integer.

## Solution

| Condition | Reflexive | Symmetric | Antisymmetric | Transitive |
| --- | --- | --- | --- | --- |
| a) $x \neq y$ | no | yes | no | no |
| b) $xy \geq 1$ | no | yes | no | yes |
| c) $x = y \pm 1$ | no | yes | no | no |
| d) $x \equiv y \pmod 7$ | yes | yes | no | yes |
| e) $x$ is a multiple of $y$ | yes | no | no | yes |
| f) both negative or both nonnegative | yes | yes | no | yes |
| g) $x = y^2$ | no | no | yes | no |
| h) $x \geq y^2$ | no | no | yes | yes |

Justifications:

- a) $x \neq x$ fails. Symmetric. Not antisymmetric: $(1, 2)$ and $(2, 1)$. Not transitive: $(1, 2), (2, 1) \in R$ but $(1, 1) \notin R$.
- b) $0 \cdot 0 = 0 < 1$, so not reflexive. Symmetric. Not antisymmetric: $(1, 2), (2, 1)$. Transitive: if $xy \geq 1$ and $yz \geq 1$, then $x, y, z$ are all nonzero and $x, z$ have the same sign (the sign of $y$ forces both). If $y > 0$ then $x, z > 0$ and $xz \geq 1$ since $xz$ is a positive integer. If $y < 0$ then $x, z < 0$ and $xz$ is a positive integer. Either way $(x, z) \in R$.
- c) Not reflexive ($x \neq x \pm 1$). Symmetric. Not antisymmetric: $(2, 1)$ and $(1, 2)$. Not transitive: $x = y + 1$ and $y = z + 1$ give $x = z + 2$, and $x = z \pm 1$ fails.
- d) Congruence modulo $7$ is an equivalence relation: reflexive, symmetric, transitive. Not antisymmetric: $(1, 8)$ and $(8, 1)$.
- e) $x = 1 \cdot x$, so reflexive. Not symmetric: $2$ is a multiple of $4$? No: $(4, 2) \in R$ but $(2, 4) \notin R$. Not antisymmetric: $(2, -2)$ and $(-2, 2)$ both hold since $2 = (-1)(-2)$. Transitive: $x = ky$ and $y = mz$ give $x = (km)z$.
- f) Reflexive. Symmetric. Not antisymmetric: $(1, 2), (2, 1)$. Transitive, because the sign class of $x$ and $y$ matches and so does that of $y$ and $z$.
- g) $x = x^2$ only for $x = 0$ or $x = 1$, so not reflexive. Not symmetric: $(4, 2) \in R$ but $(2, 4) \notin R$. Antisymmetric: $x = y^2$ and $y = x^2$ give $x = x^4$, so $x = 0$ or $x = 1$ (integer roots), and then $x = y$. Not transitive: $(16, 4), (4, 2) \in R$ but $(16, 2) \notin R$.
- h) $x \geq x^2$ fails for $x = 2$, so not reflexive. Not symmetric: $(4, 2) \in R$ but $(2, 4) \notin R$. Antisymmetric: $x \geq y^2$ and $y \geq x^2$ force $x, y \geq 0$. If $x = 0$ then $y = 0$. If $x \geq 1$ then $y \geq x^2 \geq 1$ and $x \geq y^2 \geq x^4$, so $x = 1$, and then $y = 1$. Transitive: $x \geq y^2$ and $y \geq z^2$ give $x \geq z^4 \geq z^2$, since $z^2$ is a nonnegative integer.
