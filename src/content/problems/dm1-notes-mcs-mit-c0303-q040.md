---
id: "dm1-notes-mcs-mit-c0303-q040"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 40
question_label: "8.40"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 342 / book p. 334)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R: A \to A$ be a binary relation on a set $A$. If $a_1 R a_0$, we'll say that $a_1$ is "R-smaller" than $a_0$. $R$ is called well founded when there is no infinite "R-decreasing" sequence:
$$\cdots R a_n R \cdots R a_1 R a_0, \qquad (8.11)$$
of elements $a_i \in A$.

For example, if $A = \mathbb{N}$ and $R$ is the $<$-relation, then $R$ is well founded because if you keep counting down with nonnegative integers, you eventually get stuck at zero:
$$0 < \cdots < n-1 < n.$$
But you can keep counting up forever, so the $>$-relation is not well founded:
$$\cdots > n > \cdots > 1 > 0.$$
Also, the $\le$-relation on $\mathbb{N}$ is not well founded because a constant sequence of, say, 2's, gets $\le$-smaller forever:
$$\cdots \le 2 \le \cdots \le 2 \le 2.$$

(a) If $B$ is a subset of $A$, an element $b \in B$ is defined to be R-minimal in $B$ iff there is no R-smaller element in $B$. Prove that $R: A \to A$ is well founded iff every nonempty subset of $A$ has an R-minimal element.

A logic formula of set theory has only predicates of the form "$x \in y$" for variables $x, y$ ranging over sets, along with quantifiers and propositional operations. For example,
$$\text{isempty}(x) := \forall w: \operatorname{NOT}(w \in x)$$
is a formula of set theory that means that "$x$ is empty."

(b) Write a formula $\text{member-minimal}(u, v)$ of set theory that means that $u$ is $\in$-minimal in $v$.

(c) The Foundation axiom of set theory says that $\in$ is a well founded relation on sets. Without looking it up in the text, express the Foundation axiom as a formula of set theory.

You may use "member-minimal" and "isempty" in your formula as abbreviations for the formulas defined above.

(d) Explain why the Foundation axiom implies that no set is a member of itself.

## Hint

For (a), build a decreasing sequence from a subset with no minimal element, and read a minimal element off the set of terms of a decreasing sequence. For (d), apply Foundation to $\{a\}$.

## Solution

(a) $(\Rightarrow)$ Suppose $R$ is well founded and let $B \subseteq A$ be nonempty. Assume for contradiction that $B$ has no R-minimal element. Pick $a_0 \in B$. Since $a_0$ is not R-minimal, there is $a_1 \in B$ with $a_1 R a_0$. Since $a_1$ is not R-minimal, there is $a_2 \in B$ with $a_2 R a_1$. Continuing gives an infinite R-decreasing sequence $\cdots R a_2 R a_1 R a_0$, contradicting well-foundedness.

$(\Leftarrow)$ Suppose every nonempty subset of $A$ has an R-minimal element. If there were an infinite R-decreasing sequence $\cdots R a_2 R a_1 R a_0$, the set $B := \{a_0, a_1, a_2, \ldots\}$ would be nonempty, and each $a_n$ would have the R-smaller element $a_{n+1}$ in $B$. Then $B$ would have no R-minimal element, a contradiction. So $R$ is well founded.

(b)
$$\text{member-minimal}(u, v) := \boxed{(u \in v) \wedge \forall w: (w \in v \implies \operatorname{NOT}(w \in u))}.$$

(c) Foundation says that every nonempty set has a member-minimal element:
$$\boxed{\forall x: \operatorname{NOT}(\text{isempty}(x)) \implies \exists m: \text{member-minimal}(m, x)}.$$

(d) Let $a$ be a set and suppose $a \in a$. Apply Foundation to the nonempty set $x = \{a\}$. There is $m \in \{a\}$ with $\operatorname{NOT}(m \cap \{a\} \text{ nonempty})$, that is, $m = a$ and no element of $x = \{a\}$ is a member of $m = a$. But $a \in a$ and $a \in \{a\}$, so $a$ is an element of $a \cap \{a\}$, a contradiction. Therefore $a \notin a$.
