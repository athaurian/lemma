---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q054"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 54
question_label: "54"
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

Use mathematical induction to show that given a set of $n+1$ positive integers, none exceeding $2n$, there is at least one integer in this set that divides another integer in the set.

## Hint

Induct on $n$. Given $n+2$ integers not exceeding $2n+2$, split off those not exceeding $2n$. If at most $n$ remain, both $2n+1$ and $2n+2$ are present and the inductive hypothesis can be applied to the old elements plus $n+1$.

## Solution

Let $P(n)$ be: every set of $n+1$ positive integers, none exceeding $2n$, contains one integer that divides another.

**Basis step ($n = 1$).** A set of two positive integers not exceeding $2$ must be $\{1, 2\}$, and $1 \mid 2$.

**Inductive step.** Assume $P(k)$ and let $S$ be a set of $k+2$ positive integers not exceeding $2k+2$. Let $S_1 = S \cap \{1, \ldots, 2k\}$.

If $|S_1| \ge k+1$, then $S_1$ contains $k+1$ integers not exceeding $2k$, so by the inductive hypothesis two of them divide each other, and these two lie in $S$.

Otherwise $|S_1| \le k$, and since $S$ has $k+2$ elements drawn from $\{1, \ldots, 2k+2\}$, both $2k+1$ and $2k+2$ belong to $S$ and $|S_1| = k$. Apply the inductive hypothesis to the $(k+1)$-element set $S_1 \cup \{k+1\}$, all of whose elements are at most $2k$: it contains $x, y$ with one dividing the other. If both are in $S_1$, we are done. Otherwise one of them, say $y$, equals $k+1$, and then $x \mid k+1$ (the alternative $k+1 \mid x$ forces $x = k+1$, since $x \le 2k < 2(k+1)$, contradicting distinctness), so $x \mid 2k+2 \in S$. In every case two elements of $S$ divide each other.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
