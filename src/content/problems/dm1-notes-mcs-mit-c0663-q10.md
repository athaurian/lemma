---
id: "dm1-notes-mcs-mit-c0663-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 10
question_label: "15.10"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 705)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 4.5.5
    source: md_01/refs/mcs_mit.pdf
    page: 705

---

## Problem

Use induction to prove that there are $2^n$ subsets of an $n$-element set (Theorem 4.5.5).

## Hint

Split the subsets of an $(n+1)$-element set into those that contain a chosen element and those that do not.

## Solution

Let $P(n)$ be the statement that an $n$-element set has exactly $2^n$ subsets.

Base case. For $n = 0$ the only set is $\emptyset$, whose only subset is $\emptyset$ itself, so there is $2^0 = 1$ subset and $P(0)$ holds.

Inductive step. Assume $P(n)$ holds for some $n \ge 0$ and let $A$ be a set with $n + 1$ elements. Choose $a \in A$ and put $B = A \setminus \{a\}$, so $|B| = n$. Every subset $S \subseteq A$ either contains $a$ or does not:

- if $a \notin S$, then $S \subseteq B$, and there are $2^n$ such subsets by the inductive hypothesis.
- if $a \in S$, then $S = T \cup \{a\}$ for the subset $T = S \setminus \{a\} \subseteq B$, and there are $2^n$ such subsets by the inductive hypothesis.

The two collections are disjoint and cover all subsets of $A$, so $A$ has $2^n + 2^n = 2^{n+1}$ subsets. This proves $P(n+1)$.

By induction, $P(n)$ holds for every $n \ge 0$.
