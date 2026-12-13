---
id: "dm1-notes-mcs-mit-c0111-q010"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 10
question_label: "4.10"
points: null
language: "en"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 130)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 4.1.5
    source: md_01/refs/mcs_mit.pdf
    page: 130

---

## Problem

Looking at set expressions involving just the operations $\cup, \cap, -$ and complement, Section 4.1.5 explains how to reduce proving the equality of two such expressions to verifying validity of a corresponding propositional equivalence. The same approach can provide counter-examples to set-theoretic equalities that are not valid.

For example, a counter-example to the equality
$$A - (B \cup C) = A - B \cup A - C$$
is $A = \{1\}, B = \{1\}, C = \emptyset$. Now the left hand expression evaluates to $\{1\} - (\{1\} \cup \emptyset) = \emptyset$, while the right hand expression evaluates to $\emptyset \cup (\{1\} - \emptyset) = \{1\}$.

Explain how, given a set-theoretic equality between two set expressions that is not valid, to construct a counter-example using any truth assignment that falsifies the corresponding propositional equivalence. Conclude that any set equality that is valid in a domain of size one will be valid in all domains.

## Hint

Choose a one-element domain $\{i\}$. For each set variable $X$, put $i \in X$ exactly when the truth assignment makes the corresponding propositional variable true. Membership of $i$ in an expression then mirrors the truth value of the propositional formula.

## Solution

Let $E_1$ and $E_2$ be two set expressions built from set variables, $\cup$, $\cap$, $-$ and complement, and let $e_1, e_2$ be the corresponding propositional formulas, with each set variable $X$ replaced by a propositional variable $p_X$, $\cup$ by OR, $\cap$ by AND, $-$ by AND NOT, and complement by NOT.

Take any truth assignment $v$ with $v(e_1) \ne v(e_2)$, and let $D = \{i\}$ be a one-element domain. For each set variable $X$ define
$$X = \begin{cases} \{i\} & \text{if } v(p_X) = \text{true},\\ \emptyset & \text{if } v(p_X) = \text{false}.\end{cases}$$
An easy induction on the structure of an expression $E$ shows that, for this assignment and every element $x \in D$,
$$x \in E \iff v(e) = \text{true},$$
where $e$ is the propositional formula corresponding to $E$: the base case is the definition of $X$, and union, intersection, difference and complement correspond to OR, AND, AND NOT and NOT, together with the fact that $x \in \overline{E}$ means NOT$(x \in E)$.

Applying this to $E_1$ and $E_2$: since $v(e_1) \ne v(e_2)$, the element $i$ belongs to exactly one of the two evaluated sets, so they are not equal. Thus every falsifying assignment yields a counter-example in a one-element domain.

For the conclusion, suppose a set equality fails in some domain $D$, so there is an element $x \in D$ and an assignment of sets to the variables for which $x$ belongs to exactly one side. Restrict everything to the singleton $\{x\}$: replace each set $X$ by $\{x\}$ if $x \in X$ and by $\emptyset$ otherwise. Membership of $x$ in each expression depends only on these restricted sets, so the equality fails in the one-element domain $\{x\}$ as well. Contrapositively, an equality that holds in every one-element domain holds in every domain.

## Rubric Notes

(No rubric exists for this unit.)
