---
id: "dm1-notes-mcs-mit-c0663-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 9
question_label: "15.9"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q09.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 705)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $X$ and $Y$ be finite sets.

(a) How many binary relations from $X$ to $Y$ are there?

(b) Define a bijection between the set $[X \to Y]$ of all total functions from $X$ to $Y$ and the set $Y^{|X|}$. (Recall $Y^n$ is the Cartesian product of $Y$ with itself $n$ times.) Based on that, what is $|[X \to Y]|$?

(c) Using the previous part, how many functions, not necessarily total, are there from $X$ to $Y$? How does the fraction of functions vs. total functions grow as the size of $X$ grows? Is it $O(1)$, $O(|X|)$, $O(2^{|X|})$, ...?

(d) Show a bijection between the powerset $\operatorname{pow}(X)$ and the set $[X \to \{0, 1\}]$ of 0-1-valued total functions on $X$.

(e) Let $X$ be a set of size $n$ and $B_X$ be the set of all bijections from $X$ to $X$. Describe a bijection from $B_X$ to the set of permutations of $X$. This implies that there are how many bijections from $X$ to $X$?

## Hint

(a) A binary relation is a subset of $X \times Y$. (b) Fix an enumeration of $X$ and record the values of the function in order. (c) Each element of $X$ may also be left undefined. (d) Take the indicator function of a subset. (e) A bijection $X \to X$ lists every element exactly once.

## Solution

(a) A binary relation from $X$ to $Y$ is an arbitrary subset of $X \times Y$, which has $|X| \cdot |Y|$ elements. So there are $\boxed{2^{|X||Y|}}$ such relations.

(b) Fix an enumeration $X = \{x_1, \ldots, x_n\}$ with $n = |X|$ and define
$$\Phi(f) = (f(x_1), \ldots, f(x_n)) \in Y^n.$$
Every total function gives such a tuple, and every tuple $(y_1, \ldots, y_n)$ comes from exactly one function, namely $f(x_i) = y_i$. So $\Phi$ is a bijection and
$$|[X \to Y]| = |Y^{|X|}| = \boxed{|Y|^{|X|}}.$$

(c) A function that need not be total assigns to each $x \in X$ either a value in $Y$ or nothing at all, so each element has $|Y| + 1$ options. The count is $\boxed{(|Y| + 1)^{|X|}}$.

The fraction relative to total functions is
$$\frac{(|Y|+1)^{|X|}}{|Y|^{|X|}} = \left(1 + \frac{1}{|Y|}\right)^{|X|},$$
which grows exponentially in $|X|$. It is $\Theta\!\left(\left(1 + 1/|Y|\right)^{|X|}\right)$, so it is $\boxed{O(2^{|X|})}$ but neither $O(|X|)$ nor $O(1)$.

(d) Map a subset $S \subseteq X$ to its indicator function $\chi_S \colon X \to \{0,1\}$ defined by $\chi_S(x) = 1$ if $x \in S$ and $\chi_S(x) = 0$ otherwise. The inverse maps $f \colon X \to \{0,1\}$ to $f^{-1}(1) = \{x \in X \mid f(x) = 1\}$. The two constructions undo each other, giving a bijection.

(e) Fix an enumeration $X = \{x_1, \ldots, x_n\}$. Map a bijection $f \colon X \to X$ to the sequence
$$(f(x_1), f(x_2), \ldots, f(x_n)).$$
Because $f$ is a bijection, this sequence contains every element of $X$ exactly once, so it is a permutation of $X$. Conversely, every permutation $(y_1, \ldots, y_n)$ defines the bijection $f(x_i) = y_i$. The map is a bijection, and since there are $n!$ permutations of an $n$-element set, there are
$$\boxed{n!}$$
bijections from $X$ to $X$.
