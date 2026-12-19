---
id: dm1-notes-rosen-discrete-math-8e-c0622-q55
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 55
question_label: '55'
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q53
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q53
---

## Problem

55. Show that the relation $R$ on a set $A$ is reflexive if and only if the inverse relation $R^{-1}$ is reflexive.

## Hint

Diagonal pairs are their own reverses: $(a, a) \in R \iff (a, a) \in R^{-1}$.

## Solution

For any $a \in A$, $(a, a) \in R^{-1}$ iff $(a, a) \in R$, because the reverse of $(a, a)$ is $(a, a)$ itself.

Hence $\forall a\,((a, a) \in R)$ holds iff $\forall a\,((a, a) \in R^{-1})$ holds, that is, $R$ is reflexive iff $R^{-1}$ is reflexive.
