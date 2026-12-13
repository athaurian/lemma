---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q084"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. Let $A$ and $B$ be subsets of a universal set $U$. Show that $A \subseteq B$ if and only if $\overline{B} \subseteq \overline{A}$.

## Hint

This is the contrapositive in set form: $x \notin B$ should imply $x \notin A$.

## Solution

($\Rightarrow$) Suppose $A \subseteq B$ and let $x \in \overline{B}$, so $x \notin B$. If $x$ were in $A$, then $x$ would be in $B$ because $A \subseteq B$, a contradiction. Hence $x \notin A$, i.e. $x \in \overline{A}$. So $\overline{B} \subseteq \overline{A}$.

($\Leftarrow$) Suppose $\overline{B} \subseteq \overline{A}$ and let $x \in A$, so $x \notin \overline{A}$. If $x \notin B$ then $x \in \overline{B} \subseteq \overline{A}$, contradiction. Hence $x \in B$. So $A \subseteq B$.
