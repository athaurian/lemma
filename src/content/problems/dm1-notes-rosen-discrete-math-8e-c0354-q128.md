---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q128"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 43
question_label: "43*"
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

Show that we can prove the well-ordering property when we take strong induction as an axiom instead of taking the well-ordering property as an axiom.

## Hint

Suppose a nonempty set $S$ of nonnegative integers has no least element. Use strong induction to prove $n \notin S$ for every $n$.

## Solution

Assume strong induction as an axiom and let $S$ be a nonempty set of nonnegative integers. Show $S$ has a least element.

Suppose not: $S$ has no least element. Prove by strong induction that $n \notin S$ for every nonnegative integer $n$.

**Basis step ($n = 0$).** If $0 \in S$, then $0$ would be a least element of $S$, contradiction. So $0 \notin S$.

**Inductive step.** Assume $j \notin S$ for all $0 \le j \le k$. If $k+1$ were in $S$, then every element of $S$ would be at least $k+1$ (none of $0, \ldots, k$ is in $S$), making $k+1$ the least element, contradiction. So $k+1 \notin S$.

By strong induction, no nonnegative integer belongs to $S$, contradicting $S \neq \emptyset$. Hence $S$ has a least element, which is the well-ordering property.
