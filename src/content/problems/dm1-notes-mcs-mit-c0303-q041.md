---
id: "dm1-notes-mcs-mit-c0303-q041"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 41
question_label: "8.41"
points: null
language: "en"
topics:
  - "sets"
  - "predicate-logic"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 343 / book p. 335)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 8.3.2
    source: md_01/refs/mcs_mit.pdf
    page: 343

---

## Problem

In writing formulas, it is OK to use abbreviations introduced earlier (so it is now legal to use "$=$" because we just defined it).

(a) Explain how to write a formula, $\text{Subset}_n(x, y_1, y_2, \ldots, y_n)$, of set theory[^13] that means $x \subseteq \{y_1, y_2, \ldots, y_n\}$.

(b) Now use the formula Subset$_n$ to write a formula, $\text{Atmost}_n(x)$, of set theory that means that $x$ has at most $n$ elements.

(c) Explain how to write a formula Exactly$_n$ of set theory that means that $x$ has exactly $n$ elements. Your formula should only be about twice the length of the formula Atmost$_n$.

(d) The direct way to write a formula $D_n(y_1, \ldots, y_n)$ of set theory that means that $y_1, \ldots, y_n$ are distinct elements is to write an AND of subformulas "$y_i \ne y_j$" for $1 \le i < j \le n$. Since there are $n(n-1)/2$ such subformulas, this approach leads to a formula $D_n$ whose length grows proportional to $n^2$. Describe how to write such a formula $D_n(y_1, \ldots, y_n)$ whose length only grows proportional to $n$.

Hint: Use Subset$_n$ and Exactly$_n$.

[^13]: See Section 8.3.2.

## Hint

For (a), a pure formula can only use $\in$, so say that every member of $x$ equals one of the $y_i$. For (d), a set with $n$ distinct elements is exactly a subset of $\{y_1, \ldots, y_n\}$ with $n$ elements.

## Solution

(a) Write
$$\text{Subset}_n(x, y_1, \ldots, y_n) := \boxed{\forall z: \left( z \in x \implies (z = y_1 \vee z = y_2 \vee \cdots \vee z = y_n) \right)}.$$
Each $z = y_i$ abbreviates $\forall q: (q \in z \iff q \in y_i)$.

(b) Write
$$\text{Atmost}_n(x) := \boxed{\exists y_1 \exists y_2 \cdots \exists y_n: \text{Subset}_n(x, y_1, \ldots, y_n)}.$$
The variables $y_i$ may coincide, so $\{y_1, \ldots, y_n\}$ has at most $n$ elements. Thus $x$ is a subset of a set with at most $n$ elements.

(c) For $n \ge 1$ write
$$\text{Exactly}_n(x) := \boxed{\text{Atmost}_n(x) \wedge \neg \text{Atmost}_{n-1}(x)},$$
and $\text{Exactly}_0(x) := \neg \exists z: z \in x$. The two Atmost formulas each have length linear in $n$, so Exactly$_n$ has about twice the length of Atmost$_n$.

(d) Write
$$D_n(y_1, \ldots, y_n) := \boxed{\exists x: \left( \text{Subset}_n(x, y_1, \ldots, y_n) \wedge \text{Exactly}_n(x) \right)}.$$

If $y_1, \ldots, y_n$ are distinct, then $x = \{y_1, \ldots, y_n\}$ satisfies both conjuncts. If two of them coincide, then every $x \subseteq \{y_1, \ldots, y_n\}$ has at most $n - 1$ elements, so no $x$ satisfies Exactly$_n$. So the formula holds exactly when the $y_i$ are distinct. Its length is linear in $n$.
