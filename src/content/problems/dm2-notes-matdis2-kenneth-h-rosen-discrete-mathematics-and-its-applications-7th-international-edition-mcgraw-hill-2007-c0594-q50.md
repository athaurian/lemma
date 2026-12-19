---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q50
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 50
question_label: Exercise 50
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q52
---

## Problem

Suppose that $R$ and $S$ are reflexive relations on a set $A$. Prove or disprove each of these statements.

a) $R \cup S$ is reflexive.
b) $R \cap S$ is reflexive.
c) $R \oplus S$ is irreflexive.
d) $R - S$ is irreflexive.
e) $S \circ R$ is reflexive.

## Hint

For each $a \in A$, the pair $(a,a)$ is in both $R$ and $S$. Track where it lands under each set operation.

## Solution

All five statements are true.

a) $(a,a) \in R \subseteq R \cup S$ for every $a$.

b) $(a,a)$ belongs to both $R$ and $S$, hence to $R \cap S$.

c) $(a,a)$ belongs to both $R$ and $S$, so it belongs to neither $R - S$ nor $S - R$, that is, not to $R \oplus S$. Hence $R \oplus S$ is irreflexive.

d) $(a,a) \in S$, so $(a,a) \notin R - S$. Hence $R - S$ is irreflexive.

e) For each $a$, $(a,a) \in R$ and $(a,a) \in S$, so choosing the middle element $b = a$ in the definition of composition gives $(a,a) \in S \circ R$. Hence $S \circ R$ is reflexive.