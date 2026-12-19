---
id: dm1-notes-rosen-discrete-math-8e-c0661-q01
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 1
question_label: Exercise 1
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q01.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 669 / book p. 646)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q163
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q163
---

## Problem

Which of these relations on $\{0, 1, 2, 3\}$ are equivalence relations? Determine the properties of an equivalence relation that the others lack.

a) $\{(0, 0), (1, 1), (2, 2), (3, 3)\}$

b) $\{(0, 0), (0, 2), (2, 0), (2, 2), (2, 3), (3, 2), (3, 3)\}$

c) $\{(0, 0), (1, 1), (1, 2), (2, 1), (2, 2), (3, 3)\}$

d) $\{(0, 0), (1, 1), (1, 3), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3)\}$

e) $\{(0, 0), (0, 1), (0, 2), (1, 0), (1, 1), (1, 2), (2, 0), (2, 2), (3, 3)\}$

## Hint

A relation on a set is an equivalence relation exactly when it is reflexive, symmetric, and transitive. Check the three properties separately for each relation, and stop at the first failure.

## Solution

Only a) and c) are equivalence relations.

a) Reflexive, symmetric, and transitive (it is the identity relation), so it is an equivalence relation. Its classes are the four singleton sets.

b) Not reflexive, because $(1, 1) \notin R$. It is symmetric. It is not transitive: $(0, 2), (2, 3) \in R$ but $(0, 3) \notin R$.

c) Reflexive, symmetric, and transitive, so it is an equivalence relation. Its classes are $\{0\}$, $\{1, 2\}$, and $\{3\}$.

d) Reflexive and symmetric, but not transitive: $(1, 3), (3, 2) \in R$ but $(1, 2) \notin R$.

e) Reflexive, but not symmetric: $(1, 2) \in R$ while $(2, 1) \notin R$. Not transitive either: $(2, 0), (0, 1) \in R$ but $(2, 1) \notin R$.
