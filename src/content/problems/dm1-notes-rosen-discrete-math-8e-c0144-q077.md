---
id: dm1-notes-rosen-discrete-math-8e-c0144-q077
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 26
question_label: '26'
points: null
language: en
topics:
- sets
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-worksheet-pembuktian-himpunan-q05
also_appeared_in:
- dm1-worksheet-pembuktian-himpunan-q05
---

## Problem

26. Let $A$, $B$, and $C$ be sets. Show that $(A - B) - C = (A - C) - (B - C)$.

## Hint

Rewrite both sides using $X - Y = X \cap \overline{Y}$ and compare the conditions on an element.

## Solution

For every $x$: $x \in (A - B) - C \iff x \in A \text{ and } x \notin B \text{ and } x \notin C$.

On the other side, $x \in (A - C) - (B - C) \iff (x \in A \text{ and } x \notin C) \text{ and } \text{not}(x \in B \text{ and } x \notin C)$. Since $x \notin C$ already holds, $\text{not}(x \in B \text{ and } x \notin C) \iff x \notin B$ (if $x \notin B$ it is true, and if $x \in B$ the second factor fails). So the condition is $x \in A$ and $x \notin C$ and $x \notin B$, the same as above. Hence the two sets are equal.
