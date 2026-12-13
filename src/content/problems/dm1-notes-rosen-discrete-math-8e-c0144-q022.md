---
id: dm1-notes-rosen-discrete-math-8e-c0144-q022
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 22
question_label: '22'
points: null
language: en
topics:
- sets
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q022.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q021
---

## Problem

22. What is the cardinality of each of these sets?

a) $\emptyset \quad$ b) $\{\emptyset\} \quad$ c) $\{\emptyset, \{\emptyset\}\} \quad$ d) $\{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}$

## Hint

Count the elements at the outermost level: $\{\emptyset\}$ has one element (namely $\emptyset$), and adding a new nested set increases the count by one.

## Solution

a) $|\emptyset| = \boxed{0}$.

b) $|\{\emptyset\}| = \boxed{1}$: one element, $\emptyset$.

c) $|\{\emptyset, \{\emptyset\}\}| = \boxed{2}$.

d) $|\{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}| = \boxed{3}$, since $\{\emptyset, \{\emptyset\}\}$ differs from both $\emptyset$ and $\{\emptyset\}$.
