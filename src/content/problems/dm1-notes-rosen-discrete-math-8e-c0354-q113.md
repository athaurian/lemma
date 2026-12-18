---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q113"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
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

Let $b$ be a fixed integer and $j$ a fixed positive integer. Show that if $P(b), P(b+1), \ldots, P(b+j)$ are true and $[P(b) \land P(b+1) \land \cdots \land P(k)] \to P(k+1)$ is true for every integer $k \ge b+j$, then $P(n)$ is true for all integers $n$ with $n \ge b$.

## Hint

Set $Q(m) = P(b+m)$ for $m \ge 0$ and apply the strong induction principle with basis $Q(0), \ldots, Q(j)$.

## Solution

Define $Q(m) = P(b + m)$ for every nonnegative integer $m$.

The hypotheses become: $Q(0), Q(1), \ldots, Q(j)$ are true, and for every $m \ge j$,
$$[Q(0) \land Q(1) \land \cdots \land Q(m)] \to Q(m+1).$$
This is exactly the form of strong induction with basis $Q(0), \ldots, Q(j)$, so $Q(m)$ is true for every $m \ge 0$. Translating back, $P(n) = Q(n - b)$ is true for every integer $n \ge b$.
