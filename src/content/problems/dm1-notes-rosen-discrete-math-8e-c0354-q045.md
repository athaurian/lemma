---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q045"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "counting-rules"
difficulty: 2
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

Prove that a set with $n$ elements has $n(n-1)/2$ subsets containing exactly two elements whenever $n$ is an integer greater than or equal to 2.

## Hint

Basis $n = 2$. In the inductive step split the two-element subsets of a $(k+1)$-element set into those avoiding the new element and those containing it.

## Solution

Let $P(n)$ be the statement that an $n$-element set has $n(n-1)/2$ two-element subsets, for $n \ge 2$.

**Basis step ($n = 2$).** A two-element set has exactly one two-element subset, and $2 \cdot 1/2 = 1$.

**Inductive step.** Assume $P(k)$ for some $k \ge 2$ and let $S$ be a set with $k+1$ elements. Fix $a \in S$ and put $S' = S - \{a\}$, which has $k$ elements. A two-element subset of $S$ either lies in $S'$ or is $\{a, x\}$ for some $x \in S'$. By the inductive hypothesis there are $k(k-1)/2$ of the first kind and $k$ of the second, so altogether
$$\frac{k(k-1)}{2} + k = \frac{k(k-1) + 2k}{2} = \frac{k(k+1)}{2},$$
which is $\frac{(k+1)((k+1)-1)}{2}$, that is, $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every integer $n \ge 2$.
