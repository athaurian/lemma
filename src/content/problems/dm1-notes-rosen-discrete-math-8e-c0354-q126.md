---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q126"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 41
question_label: "41*"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the well-ordering property can be proved when the principle of mathematical induction is taken as an axiom.

## Hint

Suppose a nonempty set $S$ of nonnegative integers has no least element. Prove by induction that $n \notin S$ for every $n$: if $0 \in S$ it would be least, and if $0, \ldots, k \notin S$ then $k+1 \in S$ would be least.

## Solution

Assume the principle of mathematical induction and let $S$ be a nonempty set of nonnegative integers. Show $S$ has a least element.

Suppose not: $S$ has no least element. Let $P(n)$ be the statement $n \notin S$.

**Basis step.** If $0 \in S$, then $0$ would be the least element of $S$ (as $0$ is the least nonnegative integer), contradiction. So $P(0)$ holds.

**Inductive step.** Assume $P(0), P(1), \ldots, P(k)$, that is, none of $0, \ldots, k$ is in $S$. If $k+1 \in S$, then every element of $S$ is at least $k+1$, so $k+1$ would be the least element of $S$, contradiction. Hence $P(k+1)$.

By mathematical induction $P(n)$ holds for every $n \ge 0$, so $S$ is empty, contradicting the assumption. Therefore every nonempty set of nonnegative integers has a least element.
