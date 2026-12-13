---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q050"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

50. This exercise presents Russell's paradox. Let $S$ be the set that contains a set $x$ if the set $x$ does not belong to itself, so that $S = \{x \mid x \notin x\}$.

a) Show the assumption that $S$ is a member of $S$ leads to a contradiction.

b) Show the assumption that $S$ is not a member of $S$ leads to a contradiction.

By parts (a) and (b) it follows that the set $S$ cannot be defined as it was. This paradox can be avoided by restricting the types of elements that sets can have.

## Hint

Unfold the definition: $S$ contains exactly those sets that are not members of themselves. So $S \in S$ is true exactly when $S \notin S$ is true.

## Solution

The defining property is: for every set $x$, $x \in S$ if and only if $x \notin x$.

a) Suppose $S \in S$. Applying the defining property with $x = S$, $S \in S$ implies $S \notin S$. Contradiction.

b) Suppose $S \notin S$. Then $S$ satisfies the condition "$x \notin x$", so by the defining property $S \in S$. Contradiction.

Since $S$ cannot be a member of itself and cannot fail to be either, the object $S$ cannot exist as a set: unrestricted comprehension $\{x \mid P(x)\}$ is contradictory, and modern set theory restricts how sets may be formed.
