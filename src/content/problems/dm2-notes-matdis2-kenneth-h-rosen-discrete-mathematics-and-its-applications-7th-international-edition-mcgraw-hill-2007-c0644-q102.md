---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q102"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 102
question_label: "Supp. #35"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

35. Show that the principle of well-founded induction is valid.

## Hint

Assume the inductive step and suppose some element fails $P$. A well-founded poset has a minimal element in every nonempty subset, and at a minimal counterexample the inductive premise is satisfied.

## Solution

Let $(S, \preceq)$ be well-founded, that is, there is no infinite strictly descending sequence $x_1 \succ x_2 \succ \cdots$. Equivalently, every nonempty subset of $S$ has a minimal element: if $X$ were nonempty with no minimal element, one could pick $x_1 \in X$ and then $x_{n+1} \in X$ with $x_{n+1} \prec x_n$ at each step, producing an infinite descending sequence.

Suppose $\forall x(\forall y(y \prec x \to P(y)) \to P(x))$ holds and some element fails $P$. The set $X = \{x \in S \mid \neg P(x)\}$ is nonempty, so it has a minimal element $x_0$. For every $y \prec x_0$ we have $y \notin X$ by minimality, hence $P(y)$. The inductive step then gives $P(x_0)$, a contradiction.

Therefore $P(x)$ holds for all $x \in S$, and the principle is valid.
