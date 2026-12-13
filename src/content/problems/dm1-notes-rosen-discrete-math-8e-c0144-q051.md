---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q051"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

51. Describe a procedure for listing all the subsets of a finite set.

## Hint

A set with $n$ elements has $2^n$ subsets. You can enumerate them recursively, or by matching each subset with a bit string of length $n$.

## Solution

Procedure (bit strings): let $S = \{a_1, \ldots, a_n\}$ with $n$ elements. For each integer $k$ from $0$ to $2^n - 1$: write $k$ in binary with $n$ bits $b_1 \ldots b_n$, and form the subset $T_k = \{a_i \mid b_i = 1\}$. Output $T_0, T_1, \ldots, T_{2^n-1}$.

This lists every subset exactly once: every subset $T \subseteq S$ corresponds to exactly one bit string (set $b_i = 1$ exactly when $a_i \in T$), and distinct bit strings give distinct subsets.

Alternative (recursive): $\mathcal{P}(\emptyset) = \{\emptyset\}$, and for a new element $x$: $\mathcal{P}(S \cup \{x\}) = \mathcal{P}(S) \cup \{T \cup \{x\} \mid T \in \mathcal{P}(S)\}$; iterating over the $n$ elements produces all subsets.
