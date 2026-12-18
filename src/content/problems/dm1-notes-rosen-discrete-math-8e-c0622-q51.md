---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q51"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "proof-methods"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

51. Find the error in the "proof" of the following "theorem."

"Theorem": Let $R$ be a relation on a set $A$ that is symmetric and transitive. Then $R$ is reflexive.

"Proof": Let $a \in A$. Take an element $b \in A$ such that $(a, b) \in R$. Because $R$ is symmetric, we also have $(b, a) \in R$. Now using the transitive property, we can conclude that $(a, a) \in R$ because $(a, b) \in R$ and $(b, a) \in R$.

## Hint

Find the step that asserts more than the hypotheses allow. Is there always a $b$ related to $a$?

## Solution

The error is in "Take an element $b \in A$ such that $(a, b) \in R$". Nothing in the hypotheses guarantees that such a $b$ exists. If $a$ is related to no element, the argument has no starting pair.

The "theorem" is in fact false. Let $A = \{1\}$ and $R = \emptyset$. Then $R$ is symmetric and transitive (vacuously) but not reflexive, since $(1, 1) \notin R$.

If one additionally assumes that every $a \in A$ is related to some element, then the proof's conclusion $(a, a) \in R$ is valid for that $a$.
