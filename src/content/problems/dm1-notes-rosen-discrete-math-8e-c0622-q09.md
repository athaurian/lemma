---
id: dm1-notes-rosen-discrete-math-8e-c0622-q09
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 9
question_label: '9'
points: null
language: en
topics:
- functions-and-sequences
- proof-methods
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 631)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q09
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q09
---

## Problem

9. Show that the relation $R = \emptyset$ on the empty set $S = \emptyset$ is reflexive, symmetric, and transitive.

## Hint

Each defining property is a universally quantified statement over elements or pairs of $S$. When $S = \emptyset$ there is nothing to check, so every such statement is vacuously true.

## Solution

Let $S = \emptyset$ and $R = \emptyset \subseteq S \times S$.

**Reflexive.** The definition requires $(a, a) \in R$ for every $a \in S$. There is no $a \in S$, so the statement holds vacuously.

**Symmetric.** For all $a, b \in S$, if $(a, b) \in R$ then $(b, a) \in R$. There are no pairs $a, b \in S$, so this holds vacuously.

**Transitive.** For all $a, b, c \in S$, if $(a, b) \in R$ and $(b, c) \in R$ then $(a, c) \in R$. There are no triples $a, b, c \in S$, so this holds vacuously.

Contrast with Exercise 8: on a nonempty set the empty relation fails reflexivity, because the universal statement then has an instance $(a, a) \in \emptyset$ to refute.
