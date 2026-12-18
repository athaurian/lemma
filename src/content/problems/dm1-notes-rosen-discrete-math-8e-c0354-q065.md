---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q065"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 65
question_label: "65"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $n$ is a positive integer, then
$$\sum_{\{a_1,\ldots,a_k\} \subseteq \{1,2,\ldots,n\}} \frac{1}{a_1 a_2 \cdots a_k} = n.$$
(Here the sum is over all nonempty subsets of the set of the $n$ smallest positive integers.)

## Hint

Induct on $n$. Split the sum over subsets of $\{1,\ldots,n+1\}$ into subsets not containing $n+1$ and those containing it: $T_{n+1} = T_n + \frac{1}{n+1}(1 + T_n)$.

## Solution

Let $T_n$ denote the sum over nonempty subsets of $\{1, \ldots, n\}$, and let $P(n)$ be the statement $T_n = n$.

**Basis step ($n = 1$).** $T_1 = \frac11 = 1$.

**Inductive step.** Assume $T_k = k$. Each nonempty subset of $\{1, \ldots, k+1\}$ either does not contain $k+1$ (contributing $T_k$) or is $\{k+1\} \cup S$ with $S \subseteq \{1, \ldots, k\}$, possibly empty (contributing $\frac{1}{k+1}$ times the sum over all subsets $S$ of $1/\prod S$, which is $1 + T_k$ including $S = \emptyset$). Hence
$$T_{k+1} = T_k + \frac{1 + T_k}{k+1} = k + \frac{1+k}{k+1} = k + 1,$$
using the inductive hypothesis. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $T_n = n$ for every positive integer $n$.
