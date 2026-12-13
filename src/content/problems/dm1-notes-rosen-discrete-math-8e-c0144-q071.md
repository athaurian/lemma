---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q071"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

20. Let $A$, $B$, and $C$ be sets. Show that

a) $(A \cup B) \subseteq (A \cup B \cup C)$.

b) $(A \cap B \cap C) \subseteq (A \cap B)$.

c) $(A - B) - C \subseteq A - C$.

d) $(A - C) \cap (C - B) = \emptyset$.

e) $(B - A) \cup (C - A) = (B \cup C) - A$.

## Hint

For inclusions, chase an element through the definitions. For (d), an element of $A - C$ lies outside $C$ while an element of $C - B$ lies inside $C$. For (e), prove both inclusions (or use distributivity).

## Solution

a) If $x \in A \cup B$ then $x \in A$ or $x \in B$; either way "$x \in A$ or $x \in B$ or $x \in C$" holds, so $x \in A \cup B \cup C$.

b) If $x \in A \cap B \cap C$ then $x \in A$ and $x \in B$ (and $x \in C$), so $x \in A \cap B$.

c) If $x \in (A - B) - C$ then $x \in A$, $x \notin B$, $x \notin C$; in particular $x \in A$ and $x \notin C$, so $x \in A - C$.

d) If $x \in A - C$ then $x \notin C$, but if $x \in C - B$ then $x \in C$: no element can be in both, so the intersection is empty.

e) For every $x$: $x \in (B - A) \cup (C - A) \iff (x \in B \text{ or } x \in C) \text{ and } x \notin A \iff x \in (B \cup C) - A$. Hence the sets are equal.
