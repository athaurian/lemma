---
id: "dm1-notes-mcs-mit-c0264-q031"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 31
question_label: "7.31"
points: null
language: "en"
topics:
  - "predicate-logic"
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 289-291 / book pp. 281-283)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 3.42
    source: md_01/refs/mcs_mit.pdf
    page: 103
    excerpt: "Problem 3.42. A predicate formula is in prenex form when all its quantifiers come at the beginning. For example, Œ8x 9y; 8z; 9w: P .x; w/ AND .Q.x; y/ OR R.z/\x8D"
  - kind: problem
    label: Problem 3.41
    source: md_01/refs/mcs_mit.pdf
  - kind: problem
    label: Problem 7.32
    id: dm1-notes-mcs-mit-c0264-q032

---

## Problem

Defining predicate formulas as a recursive data type leads to straightforward recursive definitions of free variables, prenex forms, and many other formula properties.

We'll only consider the propositional connectives And, Not, and Implies, since these are enough to illustrate how to handle all the other propositional connectives. For simplicity, the only atomic formulas allowed will be predicate symbols applied to variables. So function symbols and the equality symbol "$=$" will not appear.

Definition. Base case: $P(u, \dots, v)$ is a predicate formula, where $P$ is a predicate symbol and $u, \dots, v$ are variable symbols, not necessarily distinct.

Constructor step: If $F$ and $G$ are predicate formulas, then so are
$$\operatorname{Not}(F),\ (F \operatorname{And} G),\ (F \operatorname{Implies} G),\ (\exists x.\, F),\ (\forall x.\, F),$$
where $x$ is a variable.

(a) Give a recursive definition of the set $\mathrm{fvar}(F)$ of free variables in a predicate formula $F$. (A variable $x$ is free iff it has an occurrence that is not inside any subformula of the form $\exists x.[\dots]$ or $\forall x.[\dots]$.)

A predicate formula is in prenex form when all its quantifiers appear at the beginning of the formula; some examples were given in Problem 3.42. More formally, a prenex formula is a predicate formula of the form
$$\mathrm{qnt}(F).\,\mathrm{bod}(F),$$
where $\mathrm{bod}(F)$ is a quantifier-free formula, and $\mathrm{qnt}\,F$ is a (possibly empty) sequence of quantifiers
$$Q_1 x_1.\, Q_2 x_2. \dots . Q_n x_n.$$
where $Q_i$ is "$\forall$" or "$\exists$," and the $x_i$'s are distinct variables.

It is easy to convert a formula into an equivalent prenex formula if the given formula satisfies the unique variable convention: for each variable $x$, there is at most one occurrence of either a "$\forall x$" or an "$\exists x$," and that if $x$ is a free variable, there is no occurrence of a "$\forall x$" or an "$\exists x$" anywhere else in the formula. (A way of renaming variables to convert a formula into an equivalent one satisfying the unique variable convention was illustrated in Problem 3.41. The general renaming procedure is given in Problem 7.32.)

(b) Let $F$ be a predicate formula satisfying the unique variable convention. Define a recursive procedure based on the recursive definition of predicate formulas that converts $F$ into an equivalent prenex formula whose body is the same as $F$'s with the quantifiers erased. (That is, the propositional connectives of $F$ don't change, in contrast to the method suggested in Problem 3.42.)

It will help to use the notation "$\mathrm{qnt}(F)$" for the sequence
$$Q_1 x_1.\, Q_2 x_2. \dots . Q_n x_n.$$
where $\overline{\forall} := \exists$ and $\overline{\exists} := \forall$.

For example, the variable convention ensures that if $(Q x: F)$ is a subformula somewhere, then there are no free occurrences of $x$ anywhere. Therefore,
$$(Q x: F) \operatorname{And} G \quad \text{is equivalent to} \quad Q x: (F \operatorname{And} G),$$
because we can think of $G$ as simply being True or False. This explains why the following definition of $\mathrm{qnt}((F \operatorname{And} G))$ and $\mathrm{bod}((F \operatorname{And} G))$ preserves equivalence:
$$\mathrm{bod}((F \operatorname{And} G)) := (\mathrm{bod}(F) \operatorname{And} \mathrm{bod}(G)),$$
$$\mathrm{qnt}((F \operatorname{And} G)) := \mathrm{qnt}(F),\, \mathrm{qnt}(G).$$

## Hint

(a) The only constructor that removes a variable is quantification. (b) Define qnt and bod together by recursion: quantifiers accumulate in order, a Not dualizes the quantifier prefix of its argument, and Implies combines the prefixes of its two arguments.

## Solution

(a) Recursive definition:
- $\mathrm{fvar}(P(u, \dots, v)) := \{u, \dots, v\}$,
- $\mathrm{fvar}(\operatorname{Not}(F)) := \mathrm{fvar}(F)$,
- $\mathrm{fvar}((F \operatorname{And} G)) := \mathrm{fvar}(F) \cup \mathrm{fvar}(G)$,
- $\mathrm{fvar}((F \operatorname{Implies} G)) := \mathrm{fvar}(F) \cup \mathrm{fvar}(G)$,
- $\mathrm{fvar}(\exists x.\, F) := \mathrm{fvar}(F) \setminus \{x\}$,
- $\mathrm{fvar}(\forall x.\, F) := \mathrm{fvar}(F) \setminus \{x\}$.

(b) For a formula $F$ with a quantifier prefix, write $\mathrm{qnt}(F)$ for the prefix and $\mathrm{bod}(F)$ for the quantifier-free body. Define both by recursion:
- $F$ quantifier-free (atomic): $\mathrm{qnt}(F) := \epsilon$ (empty), $\mathrm{bod}(F) := F$.
- $\operatorname{Not}(F)$: $\mathrm{qnt}(\operatorname{Not}(F)) := \overline{\mathrm{qnt}(F)}$ (dualize each quantifier, keeping the order), $\mathrm{bod}(\operatorname{Not}(F)) := \operatorname{Not}(\mathrm{bod}(F))$.
- $(F \operatorname{And} G)$: $\mathrm{qnt} := \mathrm{qnt}(F)\,\mathrm{qnt}(G)$, $\mathrm{bod} := (\mathrm{bod}(F) \operatorname{And} \mathrm{bod}(G))$.
- $(F \operatorname{Implies} G)$: $\mathrm{qnt} := \mathrm{qnt}(F)\,\mathrm{qnt}(G)$, $\mathrm{bod} := (\mathrm{bod}(F) \operatorname{Implies} \mathrm{bod}(G))$.
- $(\exists x.\, F)$: $\mathrm{qnt} := \exists x.\, \mathrm{qnt}(F)$, $\mathrm{bod} := \mathrm{bod}(F)$; similarly for $\forall$.

Correctness by structural induction (with the unique variable convention): the claim is $F \equiv \mathrm{qnt}(F).\,\mathrm{bod}(F)$ and $\mathrm{bod}(F)$ is quantifier-free.
- Atomic: clear.
- $\operatorname{Not}(F)$: by the induction hypothesis $F \equiv \mathrm{qnt}(F).\mathrm{bod}(F)$, and negating a quantified formula dualizes its prefix: $\operatorname{Not}(Q x. H) \equiv \overline{Q} x. \operatorname{Not}(H)$.
- $(F \operatorname{And} G)$ and $(F \operatorname{Implies} G)$: by the induction hypothesis and the unique variable convention, the quantified variables of one formula do not occur free in the other, so the prefixes can be moved in front of the combined body (as the problem's example shows for And; for Implies use $(F \operatorname{Implies} G) \equiv (\operatorname{Not}(F) \text{ OR } G)$ or the same argument directly).
- Quantifiers: immediate from the induction hypothesis.
