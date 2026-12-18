---
id: dm1-notes-rosen-discrete-math-8e-c0622-q13
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 13
question_label: '13'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: short-answer
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0622-q05
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0622-q14
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q14
- dm1-notes-rosen-discrete-math-8e-c0622-q12
---

## Problem

13. Which relations in Exercise 5 are irreflexive?

## Hint

Check whether $(a, a)$ can belong to each relation of Exercise 5. If some Web page $a$ satisfies the condition with itself, the relation is not irreflexive.

## Solution

None of the four relations in Exercise 5 is irreflexive.

- a) $V(a) \subseteq V(a)$ always holds, so $(a, a) \in R$ for every page.
- b) $(a, a) \in R$ exactly for pages $a$ with no links, and such pages exist.
- c) $(a, a) \in R$ exactly for pages $a$ with at least one link, and such pages exist.
- d) $(a, a) \in R$ for every page $a$ that something links to, and such pages exist.

Since in each case some page is related to itself, no relation here is irreflexive.
