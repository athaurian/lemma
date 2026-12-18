---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q052"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "mathematical-induction"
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

Suppose that $m$ and $n$ are positive integers with $m > n$ and $f$ is a function from $\{1, 2, \ldots, m\}$ to $\{1, 2, \ldots, n\}$. Use mathematical induction on the variable $n$ to show that $f$ is not one-to-one.

## Hint

Basis $n = 1$: two domain elements share value $1$. In the inductive step remove the element mapping to $k+1$ and restrict the codomain to $\{1, \ldots, k\}$.

## Solution

Let $P(n)$ be: for every $m > n$, every function $f: \{1, \ldots, m\} \to \{1, \ldots, n\}$ is not one-to-one.

**Basis step ($n = 1$).** If $m > 1$, then $f(1) = f(2) = 1$, so $f$ is not one-to-one.

**Inductive step.** Assume $P(k)$ and let $f: \{1, \ldots, m\} \to \{1, \ldots, k+1\}$ with $m > k+1$. Choose $a$ with $f(a) = k+1$ if $k+1$ is in the range, otherwise let $a = m$. Define $g$ on $\{1, \ldots, m-1\}$ by relabeling: let $\pi$ be the permutation of $\{1, \ldots, k+1\}$ that interchanges $f(a)$ and $k+1$ (and fixes the rest), and set $g(j) = \pi(f(j))$ for $j \neq a$, indexed after deleting $a$ from the domain. Then $g$ maps $m-1 > k$ elements into $\{1, \ldots, k+1\}$ and $g$ takes the value $k+1$ at most once. Dropping the (unique) preimage of $k+1$ leaves a function $h: \{1, \ldots, m-2\} \to \{1, \ldots, k\}$ with $m-2 \ge k$. If $m - 2 > k$, the inductive hypothesis makes $h$ not one-to-one, hence $g$, hence $f$ is not one-to-one. If $m - 2 = k$, then $h$ maps $k$ elements into $k$ values, and $m = k+2$, so two of the $k+1$ domain elements of $g$ share a value by the pigeonhole principle applied to $g$ before dropping $k+1$'s preimage, hence $f$ is not one-to-one.

**Conclusion.** By induction, no function from an $m$-element set to an $n$-element set with $m > n$ is one-to-one.
