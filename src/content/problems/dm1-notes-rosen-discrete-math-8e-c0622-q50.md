---
id: dm1-notes-rosen-discrete-math-8e-c0622-q50
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 50
question_label: '50'
points: null
language: en
topics:
- counting-rules
- functions-and-sequences
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q50.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q48
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q48
---

## Problem

$\ast$ 50. How many transitive relations are there on a set with $n$ elements if

    a) $n = 1$? b) $n = 2$? c) $n = 3$?

## Hint

For $n = 2$ check the 16 relations on $\{0, 1\}$ from Exercise 44. For $n = 3$ a systematic case split is needed (or an exhaustive check of the $512$ relations): a relation is transitive iff $R^2 \subseteq R$.

## Solution

a) $n = 1$: the relations on $\{a\}$ are $\emptyset$ and $\{(a, a)\}$, both transitive. Count $\boxed{2}$.

b) $n = 2$: of the 16 relations on $\{0, 1\}$ listed in Exercise 44, exactly 13 are transitive (all except $R_9, R_{12}, R_{15}$). Count $\boxed{13}$.

c) $n = 3$. Checking all $512$ relations on $\{0, 1, 2\}$ for transitivity (a relation $R$ is transitive iff $R \circ R \subseteq R$) gives $\boxed{171}$.

The numbers $2, 13, 171$ agree with the known counts of transitive relations, and no closed formula is known for general $n$.
