---
id: dm1-notes-rosen-discrete-math-8e-c0144-q021
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 21
question_label: '21'
points: null
language: en
topics:
- sets
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q021.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q022
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q022
---

## Problem

21. What is the cardinality of each of these sets?

a) $\{a\} \quad$ b) $\{\{a\}\} \quad$ c) $\{a, \{a\}\} \quad$ d) $\{a, \{a\}, \{a, \{a\}\}\}$

## Hint

The cardinality is the number of distinct elements. Nesting braces does not add elements: $\{\{a\}\}$ still has one element.

## Solution

a) $|\{a\}| = \boxed{1}$.

b) $|\{\{a\}\}| = \boxed{1}$: the single element is the set $\{a\}$.

c) $|\{a, \{a\}\}| = \boxed{2}$: the elements $a$ and $\{a\}$ are distinct.

d) $|\{a, \{a\}, \{a, \{a\}\}\}| = \boxed{3}$: the elements $a$, $\{a\}$ and $\{a, \{a\}\}$ are distinct.
