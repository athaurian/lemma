---
id: "dm1-notes-mcs-mit-c0111-q002"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 2
question_label: "4.2"
points: null
language: "en"
topics:
  - "sets"
  - "predicate-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 126-127)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Express each of the following assertions about sets by a formula of set theory. Expressions may use abbreviations introduced earlier (so it is now legal to use "$=$" because we just defined it).

(a) $x = \emptyset$.

(b) $x = \{y, z\}$.

(c) $x \subseteq y$. ($x$ is a subset of $y$ that might equal $y$.)

Now we can explain how to express "$x$ is a proper subset of $y$" as a set theory formula using things we already know how to express. Namely, letting "$x \ne y$" abbreviate $\text{NOT}(x = y)$, the expression
$$(x \subseteq y \text{ AND } x \ne y),$$
describes a formula of set theory that means $x \subset y$.

From here on, feel free to use any previously expressed property in describing formulas for the following:

(d) $x = y \cup z$.

(e) $x = y - z$.

(f) $x = \operatorname{pow}(y)$.

(g) $x = \bigcup_{z \in y} z$.

This means that $y$ is supposed to be a collection of sets, and $x$ is the union of all of them. A more concise notation for "$\bigcup_{z \in y} z$" is simply "$\bigcup y$."

## Hint

Translate each assertion into "for every object $w$: $w \in x$ if and only if ...", using the definitions of the set operations. For the power set, $w \in \operatorname{pow}(y)$ means $w$ is a subset of $y$.

## Solution

Throughout, $w$ ranges over all sets, and the only primitive predicate used is membership.

(a) A set is empty exactly when nothing is an element of it:
$$x = \emptyset \quad\text{is}\quad \boxed{\forall w\, (w \notin x)}.$$

(b) $x = \{y, z\}$ exactly when its elements are $y$ and $z$:
$$\boxed{\forall w\, \bigl(w \in x \iff (w = y \lor w = z)\bigr)}.$$

(c) $x \subseteq y$ means every element of $x$ is an element of $y$:
$$\boxed{\forall w\, (w \in x \implies w \in y)}.$$

(d) $x = y \cup z$:
$$\boxed{\forall w\, \bigl(w \in x \iff (w \in y \lor w \in z)\bigr)}.$$

(e) $x = y - z$:
$$\boxed{\forall w\, \bigl(w \in x \iff (w \in y \land w \notin z)\bigr)}.$$

(f) $x = \operatorname{pow}(y)$: an element of $x$ is exactly a subset of $y$,
$$\forall w\, \bigl(w \in x \iff w \subseteq y\bigr),$$
and expanding $w \subseteq y$ from part (c) gives
$$\boxed{\forall w\, \Bigl(w \in x \iff \forall u\, (u \in w \implies u \in y)\Bigr)}.$$

(g) $x = \bigcup_{z \in y} z$: an element of $x$ belongs to at least one member of $y$,
$$\boxed{\forall w\, \bigl(w \in x \iff \exists z\, (z \in y \land w \in z)\bigr)}.$$

Each formula uses only $=$, $\in$ and logical connectives, and the abbreviations established earlier (such as $\subseteq$, $\emptyset$ and $\ne$).

## Rubric Notes

(No rubric exists for this unit.)
