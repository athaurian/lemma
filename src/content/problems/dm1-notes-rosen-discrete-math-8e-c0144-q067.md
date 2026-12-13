---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q067"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 16
question_label: "16"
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

16. Let $A$ and $B$ be sets. Show that

a) $(A \cap B) \subseteq A$. $\quad$ b) $A \subseteq (A \cup B)$. $\quad$ c) $A - B \subseteq A$. $\quad$ d) $A \cap (B - A) = \emptyset$. $\quad$ e) $A \cup (B - A) = A \cup B$.

## Hint

For the inclusions, chase an element. For (d) note that an element of $B - A$ is not in $A$. For (e) prove both inclusions.

## Solution

a) If $x \in A \cap B$ then $x \in A$ and $x \in B$; in particular $x \in A$. Hence $A \cap B \subseteq A$.

b) If $x \in A$ then "$x \in A$ or $x \in B$" holds, so $x \in A \cup B$. Hence $A \subseteq A \cup B$.

c) If $x \in A - B$ then $x \in A$ and $x \notin B$; in particular $x \in A$. Hence $A - B \subseteq A$.

d) If $x \in A \cap (B - A)$ then $x \in A$ and $x \in B - A$, but the latter means $x \notin A$: contradiction. So no element belongs, i.e. $A \cap (B - A) = \emptyset$.

e) ($\subseteq$) Let $x \in A \cup (B - A)$. If $x \in A$ then $x \in A \cup B$. If $x \in B - A$ then $x \in B$, so again $x \in A \cup B$. ($\supseteq$) If $x \in A \cup B$: when $x \in A$ we are done; when $x \notin A$ then $x \in B$ and $x \notin A$, i.e. $x \in B - A$. Hence $A \cup (B - A) = A \cup B$.
