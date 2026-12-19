---
id: dm1-notes-rosen-discrete-math-8e-c0661-q28
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 28
question_label: Exercise 28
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
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
references:
- kind: problem
  id: dm1-notes-rosen-discrete-math-8e-c0661-q03
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q190
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q190
---

## Problem

What are the equivalence classes of the equivalence relations in Exercise 3?

## Hint

Only parts a) and d) of Exercise 3 are equivalence relations. For a), the class depends on the value at 1. For d), it depends on the difference of the two functions.

## Solution

In Exercise 3 the equivalence relations are a) and d).

For a), $f \sim g$ exactly when $f(1) = g(1)$. The class of a function $f$ is $\boxed{\{g \mid g(1) = f(1)\}}$, and the classes are indexed by the integer $k = f(1)$.

For d), $f \sim g$ exactly when $f - g$ is a constant integer-valued function. The class of $f$ is $\boxed{\{g \mid g = f + C \text{ for some constant } C \in \mathbb{Z}\}}$, so the classes are the cosets of the set of constant integer-valued functions in $\mathbb{Z}^{\mathbb{Z}}$.

Parts b), c), and e) are not equivalence relations, so they have no equivalence classes.
