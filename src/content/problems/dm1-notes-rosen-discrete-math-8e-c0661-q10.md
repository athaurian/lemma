---
id: dm1-notes-rosen-discrete-math-8e-c0661-q10
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 10
question_label: Exercise 10
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 669 / book p. 646)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q172
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q172
---

## Problem

Suppose that $A$ is a nonempty set and $R$ is an equivalence relation on $A$. Show that there is a function $f$ with $A$ as its domain such that $(x, y) \in R$ if and only if $f(x) = f(y)$.

## Hint

Send each element to its own equivalence class. Theorem 1 says two elements are related exactly when their classes are equal.

## Solution

Define $f\colon A \to A/R$ by $f(x) = [x]_R$, where $[x]_R$ is the equivalence class of $x$ and $A/R$ is the set of equivalence classes.

This is a well-defined function, because each $x$ determines exactly one class $[x]_R$.

For any $x, y \in A$, Theorem 1 on equivalence relations says
$$x\,R\,y \iff [x]_R = [y]_R \iff f(x) = f(y).$$
So $f$ has $A$ as its domain and $(x, y) \in R$ exactly when $f(x) = f(y)$.
