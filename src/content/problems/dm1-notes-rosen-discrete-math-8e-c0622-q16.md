---
id: dm1-notes-rosen-discrete-math-8e-c0622-q16
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 16
question_label: '16'
points: null
language: en
topics:
- functions-and-sequences
- predicate-logic
difficulty: 1
question_format: short-answer
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q16
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q16
---

## Problem

16. Use quantifiers to express what it means for a relation to be irreflexive.

## Hint

Negate the reflexive formula $\forall a\,((a, a) \in R)$ with the universe of discourse $A$.

## Solution

A relation $R$ on a set $A$ is irreflexive exactly when
$$\boxed{\forall a \in A,\ (a, a) \notin R},$$
equivalently $\forall a\, \neg((a, a) \in R)$, with the universe of discourse $A$.

This is the negation of the reflexive formula $\forall a\,((a, a) \in R)$.
