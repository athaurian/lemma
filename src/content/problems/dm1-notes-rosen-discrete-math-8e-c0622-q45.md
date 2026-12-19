---
id: dm1-notes-rosen-discrete-math-8e-c0622-q45
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 45
question_label: '45'
points: null
language: en
topics:
- counting-rules
- functions-and-sequences
difficulty: 1
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q45.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
references:
- kind: problem
  id: dm1-notes-rosen-discrete-math-8e-c0622-q44
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q43
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q43
---

## Problem

45. How many of the 16 different relations on $\{0, 1\}$ contain the pair $(0, 1)$?

## Hint

Fix $(0, 1)$ in the relation and choose freely whether each of the other three pairs belongs.

## Solution

A relation containing $(0, 1)$ is determined by which of the remaining three pairs $(0, 0), (1, 0), (1, 1)$ it also contains. There are $2^3 = \boxed{8}$ such relations.

From the list of Exercise 44 these are $R_3, R_6, R_9, R_{10}, R_{12}, R_{13}, R_{15}, R_{16}$.
