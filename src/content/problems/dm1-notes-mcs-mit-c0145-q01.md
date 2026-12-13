---
id: "dm1-notes-mcs-mit-c0145-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 1
question_label: "5.1"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 162)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.1.** Prove by induction that every nonempty finite set of real numbers has a minimum element.

## Hint

Induct on the size of the set and peel off one element at a time.

## Solution

Let $P(n)$ be the proposition that every set of $n$ real numbers has a minimum element, for $n \ge 1$.

**Base case** ($n = 1$). A set $\{a\}$ has minimum $a$.

Inductive step: assume $P(n)$ and let $S$ be a set of $n + 1$ real numbers. Pick $x \in S$ and let $T = S \setminus \{x\}$, which has $n$ elements. By $P(n)$, $T$ has a minimum $m$. The real numbers are totally ordered, so $m$ and $x$ are comparable and $\min(m, x)$ is a minimum of $S = T \cup \{x\}$. Hence $P(n + 1)$ holds.

By induction $P(n)$ holds for every $n \ge 1$, that is, every nonempty finite set of real numbers has a minimum element.
