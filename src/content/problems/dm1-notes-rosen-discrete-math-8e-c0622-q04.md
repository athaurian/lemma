---
id: dm1-notes-rosen-discrete-math-8e-c0622-q04
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 4
question_label: '4'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 631)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q04
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q04
---

## Problem

4. Determine whether the relation $R$ on the set of all people is reflexive, symmetric, antisymmetric, and/or transitive, where $(a, b) \in R$ if and only if

   a) $a$ is taller than $b$.

   b) $a$ and $b$ were born on the same day.

   c) $a$ has the same first name as $b$.

   d) $a$ and $b$ have a common grandparent.

## Hint

Interpret each condition as a sentence about arbitrary people and test the four definitions. For antisymmetry, look for two different people related in both directions. For transitivity, try to chain two related pairs.

## Solution

a) $a$ is taller than $b$: not reflexive (nobody is taller than themselves), not symmetric, antisymmetric (nobody is taller than a person who is taller than them, so the hypothesis of antisymmetry never holds for distinct people), transitive (height comparisons chain).

b) Born on the same day: reflexive, symmetric, transitive (an equivalence relation), not antisymmetric (two different people can share a birthday).

c) Same first name: reflexive, symmetric, transitive, not antisymmetric (two different people can have the same first name).

d) Have a common grandparent: not reflexive (a person with no grandparents has no common grandparent with themselves), symmetric, not antisymmetric (two siblings share a grandparent in both directions), not transitive. For transitivity, take $b$ with two different grandparents, let $a$ be a grandchild of one of them and $c$ a grandchild of the other: $a$ and $b$ share a grandparent, $b$ and $c$ share a grandparent, but $a$ and $c$ need not share one.
