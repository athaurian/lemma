---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q156"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 156
question_label: "Exercise 29"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the smallest relation containing the relation $\{(1, 2), (1, 4), (3, 3), (4, 1)\}$ that is

a) reflexive and transitive.

b) symmetric and transitive.

c) reflexive, symmetric, and transitive.

## Hint

Close under the listed properties one at a time: add the diagonal for reflexivity, the reversed pairs for symmetry, and all composite pairs for transitivity.

## Solution

Let $S = \{(1, 2), (1, 4), (3, 3), (4, 1)\}$, with underlying set $\{1, 2, 3, 4\}$.

a) Reflexive and transitive. Add the diagonal and then close under transitivity. The cycle $1 \to 4 \to 1$ and the edge $4 \to 1 \to 2$ give $(1, 1)$ and $(4, 2)$, while $2$ and $3$ have no outgoing edges. The result is

$$\{(1, 1), (1, 2), (1, 4), (2, 2), (3, 3), (4, 1), (4, 2), (4, 4)\}.$$

b) Symmetric and transitive. The symmetric closure is $S \cup S^{-1} = \{(1, 2), (2, 1), (1, 4), (4, 1), (3, 3)\}$. Its transitive closure adds $(2, 4)$ from $2 \to 1 \to 4$, adds $(4, 2)$ from $4 \to 1 \to 2$, and adds the loops $(1, 1)$, $(2, 2)$, $(4, 4)$. The result is

$$\{(1, 1), (1, 2), (1, 4), (2, 1), (2, 2), (2, 4), (3, 3), (4, 1), (4, 2), (4, 4)\}.$$

c) Reflexive, symmetric, and transitive. The relation in b) already contains $(1, 1)$, $(2, 2)$, $(3, 3)$ and $(4, 4)$, so it is also reflexive and the answer is the same:

$$\{(1, 1), (1, 2), (1, 4), (2, 1), (2, 2), (2, 4), (3, 3), (4, 1), (4, 2), (4, 4)\}.$$

In each part the result is the smallest relation with the stated properties containing $S$, because any such relation must contain the closure computed, and the closure computed has the stated properties.
