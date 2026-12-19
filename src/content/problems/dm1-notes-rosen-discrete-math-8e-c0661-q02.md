---
id: dm1-notes-rosen-discrete-math-8e-c0661-q02
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 2
question_label: Exercise 2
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q164
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q164
---

## Problem

Which of these relations on the set of all people are equivalence relations? Determine the properties of an equivalence relation that the others lack.

a) $\{(a, b) \mid a \text{ and } b \text{ are the same age}\}$

b) $\{(a, b) \mid a \text{ and } b \text{ have the same parents}\}$

c) $\{(a, b) \mid a \text{ and } b \text{ share a common parent}\}$

d) $\{(a, b) \mid a \text{ and } b \text{ have met}\}$

e) $\{(a, b) \mid a \text{ and } b \text{ speak a common language}\}$

## Hint

Test reflexivity, symmetry, and transitivity for each relation on people. Relations based on equality (same age, same parents) are equivalence relations. Relations based on sharing an attribute can fail transitivity.

## Solution

a) Equivalence relation. Everyone has the same age as themself, the relation is symmetric, and if $a$ and $b$ are the same age and $b$ and $c$ are the same age, then $a$ and $c$ are the same age. The classes are the age groups.

b) Equivalence relation. A person has the same parents as themself, the relation is symmetric, and having the same parents is transitive. The classes are groups of siblings (people with the same two parents).

c) Reflexive (assuming every person has at least one parent), symmetric, but not transitive. Let $x$ and $y$ share a mother and $y$ and $z$ share a father, while $x$ and $z$ have no parent in common. Then $x \sim y$ and $y \sim z$ but $x \not\sim z$.

d) Symmetric, but neither reflexive nor transitive. A person has not "met" themself in the usual sense, and $x$ having met $y$, with $y$ having met $z$, says nothing about whether $x$ has met $z$.

e) Reflexive (each person speaks at least one language with themself), symmetric, but not transitive. If $x$ and $y$ share English, $y$ and $z$ share Indonesian, and $x$ and $z$ share no language, then $x \sim y$ and $y \sim z$ but $x \not\sim z$.
