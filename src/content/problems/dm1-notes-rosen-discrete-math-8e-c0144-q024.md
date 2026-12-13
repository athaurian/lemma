---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q024"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 24
question_label: "24"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

24. Can you conclude that $A = B$ if $A$ and $B$ are two sets with the same power set?

## Hint

Yes. Use that a set $S$ is an element of $\mathcal{P}(A)$ exactly when $S \subseteq A$, and look at the singleton subsets of elements.

## Solution

Yes. Suppose $\mathcal{P}(A) = \mathcal{P}(B)$. Let $a \in A$. Then $\{a\} \subseteq A$, so $\{a\} \in \mathcal{P}(A) = \mathcal{P}(B)$, hence $\{a\} \subseteq B$ and therefore $a \in B$. This shows $A \subseteq B$, and the symmetric argument shows $B \subseteq A$. Hence $A = B$.

(Conversely, if $A = B$ then trivially $\mathcal{P}(A) = \mathcal{P}(B)$.)
