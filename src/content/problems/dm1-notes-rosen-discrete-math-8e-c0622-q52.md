---
id: dm1-notes-rosen-discrete-math-8e-c0622-q52
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 52
question_label: '52'
points: null
language: en
topics:
- functions-and-sequences
- proof-methods
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q50
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q50
---

## Problem

52. Suppose that $R$ and $S$ are reflexive relations on a set $A$. Prove or disprove each of these statements.

    a) $R \cup S$ is reflexive.

    b) $R \cap S$ is reflexive.

    c) $R \oplus S$ is irreflexive.

    d) $R - S$ is irreflexive.

    e) $S \circ R$ is reflexive.

## Hint

Reflexive means $(a, a) \in R$ for every $a \in A$. Check where $(a, a)$ lands under each set operation.

## Solution

All five statements are true. Let $a \in A$. Since $R$ and $S$ are reflexive, $(a, a) \in R$ and $(a, a) \in S$.

a) $(a, a) \in R \subseteq R \cup S$, so $R \cup S$ is reflexive.

b) $(a, a) \in R \cap S$, so $R \cap S$ is reflexive.

c) $(a, a)$ belongs to both $R$ and $S$, so it is in exactly one of them for no $a$: $(a, a) \notin R \oplus S$. Hence $R \oplus S$ is irreflexive.

d) $(a, a) \in S$, so $(a, a) \notin R - S$. Hence $R - S$ is irreflexive.

e) $(a, a) \in R$ and $(a, a) \in S$ give $(a, a) \in S \circ R$, so $S \circ R$ is reflexive.
