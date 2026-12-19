---
id: dm1-notes-rosen-discrete-math-8e-c0622-q59
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 59
question_label: '59'
points: null
language: en
topics:
- functions-and-sequences
- proof-methods
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q57
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q57
---

## Problem

59. Let $R$ be a reflexive relation on a set $A$. Show that $R^n$ is reflexive for all positive integers $n$.

## Hint

Induct on $n$. A diagonal pair survives composition with $R$ because $R$ contains every diagonal pair.

## Solution

**Base case.** $R^1 = R$ is reflexive by hypothesis.

**Inductive step.** Assume $R^n$ is reflexive, that is, $(a, a) \in R^n$ for every $a \in A$. Since $(a, a) \in R$ as well, the definition of composition gives $(a, a) \in R^n \circ R = R^{n+1}$.

By induction, $R^n$ is reflexive for every positive integer $n$.
