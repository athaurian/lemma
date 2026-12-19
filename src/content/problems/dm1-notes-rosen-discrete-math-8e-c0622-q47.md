---
id: dm1-notes-rosen-discrete-math-8e-c0622-q47
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 47
question_label: '47'
points: null
language: en
topics:
- counting-rules
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q47.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q45
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q45
---

## Problem

47. a) How many relations are there on the set $\{a, b, c, d\}$?

    b) How many relations are there on the set $\{a, b, c, d\}$ that contain the pair $(a, a)$?

## Hint

A relation on a 4-element set is a subset of a 16-element set. For b), the pair $(a, a)$ is forced and the other 15 pairs are free.

## Solution

a) $|\{a, b, c, d\} \times \{a, b, c, d\}| = 16$, so the number of relations (subsets) is $2^{16} = \boxed{65{,}536}$.

b) With $(a, a)$ required, choose a subset of the remaining 15 pairs: $2^{15} = \boxed{32{,}768}$.
