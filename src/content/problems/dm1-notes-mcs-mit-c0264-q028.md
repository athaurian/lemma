---
id: "dm1-notes-mcs-mit-c0264-q028"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 28
question_label: "7.28"
points: null
language: "en"
topics:
  - "propositional-logic"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 287-288 / book pp. 279-280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In this problem we'll need to be careful about the propositional operations that apply to truth values and the corresponding symbols that appear in formulas. We'll restrict ourselves to formulas with symbols And and Not that correspond to the operations AND, NOT. We will also allow the constant symbols True and False.

(a) Give a simple recursive definition of propositional formula $F$ and the set $\mathrm{pvar}(F)$ of propositional variables that appear in it.

Let $V$ be a set of propositional variables. A truth environment $e$ over $V$ assigns truth values to all these variables. In other words, $e$ is a total function,
$$e: V \to \{T, F\}.$$

(b) Give a recursive definition of the truth value, $\mathrm{eval}(F, e)$, of propositional formula $F$ in an environment $e$ over a set of variables $V \supseteq \mathrm{pvar}(F)$.

Clearly the truth value of a propositional formula only depends on the truth values of the variables in it. How could it be otherwise? But it's good practice to work out a rigorous definition and proof of this assumption.

(c) Give an example of a propositional formula containing the variable $P$ but whose truth value does not depend on $P$. Now give a rigorous definition of the assertion that "the truth value of propositional formula $F$ does not depend on propositional variable $P$."
Hint: Let $e_1, e_2$ be two environments whose values agree on all variables other than $P$.

(d) Give a rigorous definition of the assertion that "the truth value of a propositional formula only depends on the truth values of the variables that appear in it," and then prove it by structural induction on the definition of propositional formula.

(e) Now we can formally define $F$ being valid. Namely, $F$ is valid iff
$$\forall e: \mathrm{eval}(F, e) = T.$$
Give a similar formal definition of formula $G$ being unsatisfiable. Then use the definition of eval to prove that a formula $F$ is valid iff $\operatorname{Not}(F)$ is unsatisfiable.

## Hint

(a) and (b) are ordinary structural recursions on the formula syntax. (c) $P \text{ AND } \operatorname{Not}(P)$ is always false. (d) Show that eval only reads the variables of pvar(F), by induction on F. (e) Negate the truth value.

## Solution

(a) Base cases: a propositional variable $P$ is a formula, and True, False are formulas. Constructor cases: if $F$ is a formula, so is $\operatorname{Not}(F)$; if $F, G$ are formulas, so is $(F \operatorname{And} G)$.
$\mathrm{pvar}(P) = \{P\}$, $\mathrm{pvar}(\text{True}) = \mathrm{pvar}(\text{False}) = \varnothing$, $\mathrm{pvar}(\operatorname{Not}(F)) = \mathrm{pvar}(F)$, $\mathrm{pvar}((F \operatorname{And} G)) = \mathrm{pvar}(F) \cup \mathrm{pvar}(G)$.

(b) For an environment $e$ over $V \supseteq \mathrm{pvar}(F)$:
- $\mathrm{eval}(P, e) := e(P)$,
- $\mathrm{eval}(\text{True}, e) := T$, $\mathrm{eval}(\text{False}, e) := F$,
- $\mathrm{eval}(\operatorname{Not}(F), e) := \mathrm{NOT}(\mathrm{eval}(F, e))$,
- $\mathrm{eval}((F \operatorname{And} G), e) := \mathrm{eval}(F, e) \text{ AND } \mathrm{eval}(G, e)$.

(c) $F = (P \operatorname{And} \operatorname{Not}(P))$ contains $P$ but is false under both values of $P$.
Definition: $F$ does not depend on $P$ iff for all environments $e_1, e_2$ over $V \supseteq \mathrm{pvar}(F)$ that agree on every variable other than $P$, $\mathrm{eval}(F, e_1) = \mathrm{eval}(F, e_2)$.

(d) Definition: the truth value of $F$ only depends on $\mathrm{pvar}(F)$ iff for all $e_1, e_2$ over $V \supseteq \mathrm{pvar}(F)$ that agree on $\mathrm{pvar}(F)$, $\mathrm{eval}(F, e_1) = \mathrm{eval}(F, e_2)$.
Proof by structural induction. Base cases: for a variable $P$, agreement on $\{P\}$ gives $e_1(P) = e_2(P)$; for True and False, eval is constant.
Constructor cases: if $e_1, e_2$ agree on $\mathrm{pvar}(\operatorname{Not}(F)) = \mathrm{pvar}(F)$, then by the induction hypothesis $\mathrm{eval}(F, e_1) = \mathrm{eval}(F, e_2)$, and applying NOT preserves equality. For $(F \operatorname{And} G)$: agreement on $\mathrm{pvar}(F) \cup \mathrm{pvar}(G)$ gives agreement on each, so by the induction hypotheses the two eval values of $F$ agree and those of $G$ agree, and AND preserves equality.

(e) $G$ is unsatisfiable iff $\forall e: \mathrm{eval}(G, e) = F$.
Since $\mathrm{eval}(\operatorname{Not}(F), e) = \mathrm{NOT}(\mathrm{eval}(F, e))$, for every $e$ the value $\mathrm{eval}(\operatorname{Not}(F), e)$ is $F$ exactly when $\mathrm{eval}(F, e)$ is $T$. Hence
$$\forall e: \mathrm{eval}(F,e) = T \quad\iff\quad \forall e: \mathrm{eval}(\operatorname{Not}(F), e) = F,$$
which is the claim.
