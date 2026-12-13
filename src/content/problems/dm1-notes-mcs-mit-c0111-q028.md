---
id: "dm1-notes-mcs-mit-c0111-q028"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 28
question_label: "4.28"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 136-137)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Let $R: D \to D$ be a binary relation on a set $D$. Let $x, y$ be variables ranging over $D$. Indicate the expressions below whose meaning is that $R$ is an injective relation $[\le 1\ \text{in}]$. Remember that $R(x) \triangleq \{y \mid x \mathrel{R} y\}$, and $R$ is not necessarily a function or a total relation.

(i) $R(x) \cap R(y) = \emptyset$

(ii) $R(x) = R(y) \implies x = y$

(iii) $R(x) \cap R(y) = \emptyset \implies x \ne y$

(iv) $x \ne y \implies R(x) \ne R(y)$

(v) $R(x) \cap R(y) \ne \emptyset \implies x \ne y$

(vi) $R(x) \cap R(y) \ne \emptyset \implies x = y$

(vii) $R^{-1}(R(x)) = \{x\}$

(viii) $R^{-1}(R(x)) \subseteq \{x\}$

(ix) $R^{-1}(R(x)) \supseteq \{x\}$

(x) $R(R^{-1}(x)) \subseteq \{x\}$

(xi) $R(R^{-1}(x)) \supseteq \{x\}$

(xii) $x \ne y \implies R(x) \cap R(y) = \emptyset$

(b) Give an example of a set $S$ such that there is no total injective relation from $S$ to the real interval $[0, 1]$.

## Hint

Injectivity means no element $b$ of the codomain receives arrows from two distinct elements. Of the twelve formulas, test them with a shared target: if $R(x) \cap R(y) \ne \emptyset$ for $x \ne y$, injectivity fails. For (b), use Cantor's theorem.

## Solution

(a) The expressions equivalent to injectivity are (vi), (viii) and (xii).

- (vi) says that a shared target forces $x = y$, which is exactly $[\le 1\ \text{in}]$, and (xii) is its contrapositive.
- (viii): $z \in R^{-1}(R(x))$ means $z$ and $x$ share a target. If $R$ is injective this forces $z = x$, so the set is contained in $\{x\}$, and conversely a violation means two distinct elements share a target.

The others are not equivalent. Here is a quick reading of each.

(i) and (v): taking $x = y$ forces $R(x) = \emptyset$ for all $x$, i.e. $R$ empty.

(ii) and (iv): these say the sets $R(x)$ separate the elements, which fails for injective $R$ when two elements have empty image.

(iii): taking $x = y$ forces every $R(x)$ empty.

(vii): this is injective plus total, since $x \in R^{-1}(R(x))$ requires an arrow out of $x$.

(ix): this just says every element has an arrow out, i.e. $R$ is total.

(x): $z$ and $x$ share a source; this is the function property $[\le 1\ \text{out}]$.

(xi): this says every element receives an arrow, i.e. $R$ is surjective.

(b) Take $S = \boxed{\operatorname{pow}([0, 1])}$. By Cantor's theorem, $|S| > |[0, 1]|$, so there is no injection from $S$ into $[0, 1]$, and hence no total injective relation either: from such a relation one can select one arrow for each $s \in S$, and because no two elements share a target this would give an injection $S \to [0, 1]$, contradicting Cantor.

## Rubric Notes

(No rubric exists for this unit.)
