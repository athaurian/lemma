---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q046"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 46
question_label: "46*"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that a set with $n$ elements has $n(n-1)(n-2)/6$ subsets containing exactly three elements whenever $n$ is an integer greater than or equal to 3.

## Hint

Basis $n = 3$. In the inductive step a three-element subset of $S' \cup \{a\}$ either avoids $a$ or is a pair in $S'$ together with $a$, so add $\binom{k}{2} = k(k-1)/2$.

## Solution

Let $P(n)$ be the statement that an $n$-element set has $n(n-1)(n-2)/6$ three-element subsets, for $n \ge 3$.

**Basis step ($n = 3$).** A three-element set has exactly one three-element subset, and $3 \cdot 2 \cdot 1/6 = 1$.

**Inductive step.** Assume $P(k)$ and let $S$ be a set with $k+1$ elements. Fix $a \in S$ and put $S' = S - \{a\}$, with $k$ elements. A three-element subset of $S$ either lies in $S'$ (there are $k(k-1)(k-2)/6$ by the inductive hypothesis) or consists of $a$ together with a two-element subset of $S'$ (there are $k(k-1)/2$ by Exercise 45). The total is
$$\frac{k(k-1)(k-2)}{6} + \frac{k(k-1)}{2} = \frac{k(k-1)(k-2) + 3k(k-1)}{6} = \frac{k(k-1)(k+1)}{6} = \frac{(k+1)k(k-1)}{6},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every integer $n \ge 3$.
