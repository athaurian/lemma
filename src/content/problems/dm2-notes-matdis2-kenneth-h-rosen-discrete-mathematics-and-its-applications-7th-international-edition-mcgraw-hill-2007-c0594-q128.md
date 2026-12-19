---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q128"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 128
question_label: "Exercise 1"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation on the set $\{0, 1, 2, 3\}$ containing the ordered pairs $(0, 1)$, $(1, 1)$, $(1, 2)$, $(2, 0)$, $(2, 2)$, and $(3, 0)$. Find the a) reflexive closure of $R$. b) symmetric closure of $R$.

## Hint

The reflexive closure adds exactly the missing pairs $(x, x)$, and the symmetric closure adds the reverse of every ordered pair.

## Solution

The reflexive closure is $R \cup \Delta$, where $\Delta = \{(x, x) \mid x \in \{0, 1, 2, 3\}\}$. The pairs $(1, 1)$ and $(2, 2)$ already belong to $R$, so only $(0, 0)$ and $(3, 3)$ are new:

$$R \cup \Delta = \{(0, 0), (0, 1), (1, 1), (1, 2), (2, 0), (2, 2), (3, 0), (3, 3)\}.$$

The symmetric closure is $R \cup R^{-1}$, where reversing every pair gives

$$R^{-1} = \{(1, 0), (1, 1), (2, 1), (0, 2), (2, 2), (0, 3)\}.$$

Hence

$$R \cup R^{-1} = \{(0, 1), (0, 2), (0, 3), (1, 0), (1, 1), (1, 2), (2, 0), (2, 1), (2, 2), (3, 0)\}.$$

Both answers are the smallest relations with the required property containing $R$: every reflexive relation containing $R$ must contain each $(x, x)$, and every symmetric one must contain $(b, a)$ whenever it contains $(a, b)$.
