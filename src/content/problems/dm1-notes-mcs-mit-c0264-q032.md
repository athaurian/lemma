---
id: "dm1-notes-mcs-mit-c0264-q032"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 32
question_label: "7.32"
points: null
language: "en"
topics:
  - "predicate-logic"
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 291-293 / book pp. 283-285)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Part (b) as printed is false for free occurrences: with F = Q(x) and V = {x}, left(UV2(F,V)) = Q(x) contains x. The solution proves the bound-occurrence reading and states it explicitly."
  - "In the quantifier case y = newvar(V) avoids only V, so part (c) needs y to be fresh also for the variables of G. The solution states this requirement."
references:
  - kind: problem
    label: Problem 3.41
    source: md_01/refs/mcs_mit.pdf

---

## Problem

In all modern programming languages, re-using the same procedure names or procedure parameters within different procedure declarations doesn't cause trouble. The programming language's "scoping" rules eliminate any ambiguity about which procedure names or procedure parameters bind to which declarations in any particular context. It's always safe to choose whatever names you like, and your procedure will behave as if your chosen names were unique, and never appeared elsewhere.

The same thing happens in predicate formulas.$^{12}$ A variable $x$ may appear at different places bound by different $\forall x$ or $\exists x$ quantifiers, but there are standard rules for figuring out which quantifier binds which occurrence of $x$. In fact, there is a way to rename variables to make the variable bindings explicit without changing the meaning of the formula or its structure. An example of this was given in Problem 3.41.

In this problem, we give a recursive definition of a general variable renaming function UV that converts any predicate formula $F$ into an equivalent formula $UV(F)$ that satisfies the unique variable convention:

- For every variable $x$ occurring in $UV(F)$, there is at most one quantified occurrence of $x$, that is, at most one occurrence of either "$\forall x$" or "$\exists x$," and moreover, "$\forall x$" and "$\exists x$" don't both occur, and
- if there is a subformula of $UV(F)$ of the form $\forall x: G$ or the form $\exists x: G$, then all the occurrences of $x$ that appear anywhere in the whole formula are within the subformula.

From here on we will ignore the distinction between connective symbols and propositional operations, for example, between the symbol And and the operation AND. We also restrict ourselves to the propositional connectives AND and NOT.

To define the function UV, we need an operation that mindlessly renames variables (free and bound). We recursively define $\mathrm{renm}(F, x := y)$ to be a mindless renaming of all occurrences of $x$ in $F$ to $y$:

Definition. The renaming function, renm, is defined recursively as follows:

For variables $x, y, z$,
$$\mathrm{renm}(x, x := y) := y;$$
$$\mathrm{renm}(z, x := y) := z \qquad (\text{for } z \text{ different from } x):$$

Base case: $P(u, \dots, v)$
$$\mathrm{renm}(P(u, \dots, v), x := y) := P(\mathrm{renm}(u, x := y), \dots, \mathrm{renm}(v, x := y)).$$

Constructors:
$$\mathrm{renm}(\operatorname{NOT}(G), x := y) := \operatorname{NOT}(\mathrm{renm}(G, x := y));$$
$$\mathrm{renm}((G \operatorname{AND} H), x := y) := (\mathrm{renm}(G, x := y) \operatorname{AND} \mathrm{renm}(G, x := y));$$
$$\mathrm{renm}(\forall u: G, x := y) := \forall\,\mathrm{renm}(u, x := y): \mathrm{renm}(G, x := y);$$
$$\mathrm{renm}(\exists u: G, x := y) := \exists\,\mathrm{renm}(u, x := y): \mathrm{renm}(G, x := y).$$

To define the Unique Variable Convention transform, we will actually need an auxiliary function UV2 that takes two arguments, the formula F to be converted, and a set V of already-used variables that have to be avoided. Moreover, UV2(F, V) will return a pair of results: left(UV2(F, V)) will be a converted formula satisfying the unique variable convention, and right(UV2(F, V)) will be the set V extended with all the variables that appear in left(UV2(F, V)). These are the variables which must be avoided when renaming other formulas. Then we will define
$$UV(F) := UV2(F, \varnothing).$$

Let newvar be a function with the property that for any finite set V of variables, newvar(V) is a "new" variable not in V.

Definition. Base case: ($F = P(u, \dots, v)$):
$$\mathrm{left}(UV2(F, V)) := F;$$
$$\mathrm{right}(UV2(F, V)) := V \cup \{u, \dots, v\}.$$

Constructors:

Case ($F = \operatorname{NOT}(G)$):
$$\mathrm{left}(UV2(F, V)) := \operatorname{NOT}(\mathrm{left}(UV2(G, V)));$$
$$\mathrm{right}(UV2(F, V)) := \mathrm{right}(UV2(G, V)).$$

Case $F = (G \operatorname{AND} H)$: Let $V' := \mathrm{right}(UV2(G, V))$.
$$\mathrm{left}(UV2(F, V)) := (\mathrm{left}(UV2(G, V)) \operatorname{AND} \mathrm{left}(UV2(H, V')));$$
$$\mathrm{right}(UV2(F, V)) := \mathrm{right}(UV2(H, V')).$$

Case ($F = Qx: G$) where $Q = \exists, \forall$:
Let $y := \mathrm{newvar}(V)$, $V' := V \cup \{y\}$.
$$\mathrm{left}(UV2(F, V)) := Qy: \mathrm{renm}((\mathrm{left}(UV2(G, V'))), x := y);$$
$$\mathrm{right}(UV2(F, V)) := \mathrm{right}(UV2(G, V')).$$

(a) A predicate formula defines a property of its free variables, so converting it to an equivalent formula should leave the same set of free variables. Prove that
$$\mathrm{fvar}(F) = \mathrm{fvar}(UV2(F, V))$$
for all sets of variables $V$.

(b) Prove that $UV2(F, V)$ contains no occurrence of any variable in $V$.

(c) Prove that $UV2(F, V)$ satisfies the unique variable convention.

(d) When there is no need to avoid a particular set of variables, the UV function will convert a formula back into a standard one: prove that
$$UV(UV2(F, V)) = UV(F)$$
for all formulas $F$ and sets $V$ of variables.

$^{12}$ In fact historically, these issues of variable binding scope first came up in the study of predicate formulas.

## Hint

Write $H_V := \mathrm{left}(UV2(F,V))$ and $R_V := \mathrm{right}(UV2(F,V))$, and note $R_V = V \cup \mathrm{vars}(H_V)$. Prove a combined induction hypothesis for (a)-(c). For (b), what is provable is that the quantified occurrences avoid $V$, since free occurrences of variables in $V$ cannot be renamed away. For (d), both sides are equivalent to $F$, have the same free variables, and satisfy the unique variable convention, and the renaming order is the same left-to-right traversal.

## Solution

Notation: when $UV2(F,V)$ is used as a formula, it denotes $\mathrm{left}(UV2(F,V))$, and $R_V := \mathrm{right}(UV2(F,V)) = V \cup \mathrm{vars}(\mathrm{left}(UV2(F,V)))$.

(a) Structural induction on $F$, for all $V$. The claim is $\mathrm{fvar}(\mathrm{left}(UV2(F,V))) = \mathrm{fvar}(F)$.

Base: $\mathrm{left} = P(u,\dots,v)$ and $\mathrm{fvar} = \{u,\dots,v\}$, unchanged.

$\operatorname{NOT}(G)$: $\mathrm{left} = \operatorname{NOT}(\mathrm{left}(UV2(G,V)))$, and $\mathrm{fvar}(\operatorname{NOT}(G)) = \mathrm{fvar}(G)$, so the induction hypothesis applies.

$(G \operatorname{AND} H)$: $V' = R_V(G) \supseteq V$, and
$$\mathrm{fvar}(\mathrm{left}(UV2(F,V))) = \mathrm{fvar}(\mathrm{left}(UV2(G,V))) \cup \mathrm{fvar}(\mathrm{left}(UV2(H,V'))) = \mathrm{fvar}(G) \cup \mathrm{fvar}(H),$$
using the induction hypothesis twice (valid for every set of variables, in particular $V$ and $V'$).

$Qx: G$: let $y = \mathrm{newvar}(V)$ and $V' = V \cup \{y\}$. Then
$$\mathrm{left} = Qy: \mathrm{renm}(\mathrm{left}(UV2(G,V')), x := y).$$
Mindless renaming has the property
$$\mathrm{fvar}(\mathrm{renm}(K, x := y)) = \big(\mathrm{fvar}(K) \setminus \{x\}\big) \cup \{y \text{ if } x \in \mathrm{fvar}(K)\}.$$
By the induction hypothesis $\mathrm{fvar}(K) = \mathrm{fvar}(G)$ with $K = \mathrm{left}(UV2(G,V'))$. Removing the quantified variable $y$ gives
$$\mathrm{fvar}(\mathrm{left}) = \big(\mathrm{fvar}(G) \setminus \{x\}\big) \cup \big(\{y \text{ if } x \in \mathrm{fvar}(G)\} \setminus \{y\}\big) = \mathrm{fvar}(G) \setminus \{x\} = \mathrm{fvar}(Qx:G).$$

(b) The literal statement fails for free occurrences: for $F = Q(x)$ and $V = \{x\}$, $\mathrm{left}(UV2(F,V)) = Q(x)$ contains $x$. What the construction guarantees, and what the proof of (c) uses, is the following: every quantified occurrence in $\mathrm{left}(UV2(F,V))$ is of a variable not in $V$. Prove this by structural induction. Base: there are no quantifiers. NOT and AND: the quantified occurrences are those of the subformulas, and the subformulas are processed with $V$ and $V' \supseteq V$. Quantifier case: the new quantifier is $Qy$ with $y = \mathrm{newvar}(V) \notin V$, and the quantified occurrences inside are handled with $V' \supseteq V$.

Additionally, every occurrence of a variable $z \in V$ in $\mathrm{left}(UV2(F,V))$ is free in $F$: prove it by the same induction (base: all occurrences in $F$ are free; in the quantifier case, if $z \in V$ then $z \ne y$, and $\mathrm{renm}$ only deletes occurrences of $x$, so $z$ occurs iff it occurred before, where it was free in $G$, and $z \ne x$ gives that it is free in $Qx:G$).

(c) Prove the two clauses of the unique variable convention for $H_V = \mathrm{left}(UV2(F,V))$ by structural induction:
1. each variable has at most one quantified occurrence in $H_V$;
2. if $Qx: K$ is a subformula of $H_V$, every occurrence of $x$ in $H_V$ lies inside $K$.

Base: atomic formulas have no quantifiers.

NOT and AND: by the induction hypothesis the quantified variables of the $G$ part are unique and enclosed, and the same for the $H$ part (processed with $V'$). A quantified variable of the $G$ part lies in $R_V(G) \subseteq V'$, so by (b) it has no quantified occurrence in the $H$ part, and it has no occurrence at all in the $H$ part except possibly free occurrences that are free in $H$, which do not violate the two clauses (they are not quantified). This separates the two parts, so both clauses hold.

Quantifier case: $H_V = Qy: K$ with $K = \mathrm{renm}(\mathrm{left}(UV2(G,V')), x := y)$ and $y \notin V$. By the induction hypothesis $\mathrm{left}(UV2(G,V'))$ satisfies the convention. Renaming $x$ to $y$ keeps at most one quantified occurrence per variable (provided $y$ has no quantified occurrence in $\mathrm{left}(UV2(G,V'))$, which holds because $y \in V'$ and by (b) quantified occurrences avoid $V'$), and the occurrences of $y$ in $K$ are exactly the renamed occurrences of $x$. For clause 2 we also need all occurrences of $y$ in $H_V$ to be inside $K$: this requires that $y$ does not occur outside $K$, which follows if $y$ is chosen fresh for $V$ and for all variables of $G$ (the definition only guarantees freshness for $V$, so the argument uses a newvar that avoids $\mathrm{vars}(G)$ as well). Under that choice, all occurrences of $y$ are the renamed ones inside $K$, and the other variables are handled by the induction hypothesis.

(d) Both $UV(UV2(F,V))$ and $UV(F)$ are obtained by the same left-to-right traversal: by (a)-(c), $H = UV2(F,V)$ is equivalent to $F$, has the same free variables, and satisfies the unique variable convention. The function $UV$ renames each quantified variable, in the order of the traversal, to $\mathrm{newvar}$ of the accumulated set of variables, which depends only on the structure and free variables of the formula. Since $H$ and $F$ have the same structure with the same free variables (only bound variables were renamed), the traversal renames them to the same fresh variables. Hence $UV(H) = UV(F)$.
