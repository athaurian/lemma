---
id: dm1-notes-rosen-discrete-math-8e-c0661-q29
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 29
question_label: Exercise 29
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q29.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
references:
- kind: problem
  id: dm1-notes-rosen-discrete-math-8e-c0661-q25
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q191
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q191
---

## Problem

What is the equivalence class of the bit string 011 for the equivalence relation in Exercise 25?

## Hint

Exercise 25 relates strings with the same number of 1s. Count the 1s in 011 and describe every string with that count.

## Solution

The string 011 contains exactly two 1s, so its class is the set of all bit strings with exactly two 1s:
$$[\texttt{011}] = \boxed{\{t \mid t \text{ is a bit string with exactly two 1s}\}}.$$
Every bit string with exactly two 1s belongs to it, whatever its length.
