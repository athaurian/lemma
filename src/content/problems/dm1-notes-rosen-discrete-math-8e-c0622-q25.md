---
id: dm1-notes-rosen-discrete-math-8e-c0622-q25
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 25
question_label: '25'
points: null
language: en
topics:
- functions-and-sequences
- counting-rules
difficulty: 2
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q25.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q25
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q25
---

## Problem

25. How many different relations are there from a set with $m$ elements to a set with $n$ elements?

## Hint

A relation from $A$ to $B$ is a subset of $A \times B$, and $|A \times B| = mn$.

## Solution

A relation from $A$ to $B$ is any subset of $A \times B$. If $|A| = m$ and $|B| = n$, then $|A \times B| = mn$, and a set with $mn$ elements has $2^{mn}$ subsets.

So there are $\boxed{2^{mn}}$ relations from an $m$-element set to an $n$-element set. For example, with $m = 3$ and $n = 2$ there are $2^{6} = 64$ relations.
