---
id: dm1-notes-rosen-discrete-math-8e-c0144-q041
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 41
question_label: '41'
points: null
language: en
topics:
- sets
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q042
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q042
---

## Problem

41. Explain why $A \times B \times C$ and $(A \times B) \times C$ are not the same.

## Hint

Compare the shapes of their elements: a triple versus a pair whose first coordinate is itself a pair.

## Solution

An element of $A \times B \times C$ is a triple $(a, b, c)$ with $a \in A$, $b \in B$, $c \in C$. An element of $(A \times B) \times C$ is an ordered pair whose first coordinate is itself an ordered pair: $((a, b), c)$.

These are different objects: $(a, b, c)$ has three entries, while $((a, b), c)$ has two entries, the first of which is the pair $(a, b)$. For example, with $A = \{0\}$, $B = \{1\}$, $C = \{2\}$, $A \times B \times C = \{(0, 1, 2)\}$ but $(A \times B) \times C = \{((0, 1), 2)\}$, and $(0, 1, 2) \ne ((0, 1), 2)$. They have the same cardinality and are in an obvious bijection, but they are not equal as sets.
