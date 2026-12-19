---
id: dm1-notes-rosen-discrete-math-8e-c0622-q08
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 8
question_label: '8'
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q08
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q08
---

## Problem

8. Show that the relation $R = \emptyset$ on a nonempty set $S$ is symmetric and transitive, but not reflexive.

## Hint

Symmetric and transitive are implications over pairs in $R$, and there are no pairs, so both hold vacuously. Reflexivity is a positive requirement over the elements of $S$, and $S$ is nonempty.

## Solution

Let $S \neq \emptyset$ and $R = \emptyset \subseteq S \times S$.

**Symmetric.** The definition requires: for all $a, b \in S$, if $(a, b) \in R$ then $(b, a) \in R$. The hypothesis $(a, b) \in R$ is false for every pair, so the implication is true for every pair.

**Transitive.** The definition requires: for all $a, b, c \in S$, if $(a, b) \in R$ and $(b, c) \in R$ then $(a, c) \in R$. The conjunction $(a, b) \in R \land (b, c) \in R$ is false for all triples, so the implication is true.

**Not reflexive.** Reflexivity requires $(a, a) \in R$ for every $a \in S$. Choose any $a \in S$ (possible since $S$ is nonempty). Then $(a, a) \notin \emptyset = R$, so the requirement fails.
