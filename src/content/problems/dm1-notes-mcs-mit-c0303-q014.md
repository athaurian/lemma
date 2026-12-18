---
id: "dm1-notes-mcs-mit-c0303-q014"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 14
question_label: "8.14"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 328-329 / book pp. 320-321)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

This problem provides a proof of the [Schröder-Bernstein] Theorem:
$$\text{If } A \mathrel{\text{inj}} B \text{ and } B \mathrel{\text{inj}} A, \text{ then } A \mathrel{\text{bij}} B. \qquad (8.9)$$

Since $A \mathrel{\text{inj}} B$ and $B \mathrel{\text{inj}} A$, there are are total injective functions $f: A \to B$ and $g: B \to A$.

Assume for simplicity that $A$ and $B$ have no elements in common. Let's picture the elements of $A$ arranged in a column, and likewise $B$ arranged in a second column to the right, with left-to-right arrows connecting $a$ to $f(a)$ for each $a \in A$ and likewise right-to-left arrows for $g$. Since $f$ and $g$ are total functions, there is exactly one arrow out of each element. Also, since $f$ and $g$ are injections, there is at most one arrow into any element.

So starting at any element, there is a unique and unending path of arrows going forwards (it might repeat). There is also a unique path of arrows going backwards, which might be unending, or might end at an element that has no arrow into it. These paths are completely separate: if two ran into each other, there would be two arrows into the element where they ran together.

This divides all the elements into separate paths of four kinds:

- (i) paths that are infinite in both directions,
- (ii) paths that are infinite going forwards starting from some element of $A$.
- (iii) paths that are infinite going forwards starting from some element of $B$.
- (iv) paths that are unending but finite.

(a) What do the paths of the last type (iv) look like?

(b) Show that for each type of path, either

- (i) the $f$-arrows define a bijection between the $A$ and $B$ elements on the path, or
- (ii) the $g$-arrows define a bijection between $B$ and $A$ elements on the path, or
- (iii) both sets of arrows define bijections.

For which kinds of paths do both sets of arrows define bijections?

(c) Explain how to piece these bijections together to form a bijection between $A$ and $B$.

(d) Justify the assumption that $A$ and $B$ are disjoint.

## Hint

The arrows alternate between $A$ and $B$. A path has a first element exactly when it is finite going backwards, and a bijection from $A$-elements to $B$-elements fails only when some $B$-element has no incoming $f$-arrow, that is, only when the path starts at $B$.

## Solution

(a) A path of type (iv) is a cycle. Since every element has exactly one outgoing arrow, following the arrows from any element either runs through infinitely many new elements or eventually returns to an element already visited. In the second case the walk repeats forever around a finite set of elements, alternately in $A$ and in $B$. So type (iv) consists of finite cycles, closed under both the forward and the backward arrow.

(b) On any path the elements alternate $A, B, A, B, \ldots$, because $f$ goes from $A$ to $B$ and $g$ goes from $B$ to $A$. Consider the $A$-elements and $B$-elements of one path.

- The $f$-arrows are injective on the path, so $f$ gives a bijection from the $A$-elements onto the $B$-elements exactly when every $B$-element has an incoming $f$-arrow. That fails exactly when some $B$-element is the first element of the path, that is, has no incoming arrow at all.
- The $g$-arrows are injective too, so $g$ gives a bijection from the $B$-elements onto the $A$-elements exactly when no $A$-element is the first element of the path.

Now check each type.

- Type (i) is bi-infinite and has no first element, so both $f$ and $g$ give bijections.
- Type (ii) starts at an element of $A$, so $f$ gives a bijection and $g$ does not.
- Type (iii) starts at an element of $B$, so $g$ gives a bijection and $f$ does not.
- Type (iv) is a cycle and has no first element, so both give bijections.

Both sets of arrows give bijections exactly for types (i) and (iv).

(c) Define $e: A \to B$ path by path.

- If $a$ lies on a path of type (i), (ii), or (iv), set $e(a) := f(a)$.
- If $a$ lies on a path of type (iii), set $e(a) := g^{-1}(a)$, which exists because $g$ is a bijection from the $B$-elements to the $A$-elements on such a path.

The paths partition $A \cup B$ and are invariant under both arrows. On each path, the chosen rule is a bijection between the $A$-elements and the $B$-elements of that path. A union of bijections with disjoint domains and ranges is a bijection, so $e$ is a bijection $A \to B$.

(d) If $A$ and $B$ are not disjoint, replace them by the disjoint sets $A' := A \times \{0\}$ and $B' := B \times \{1\}$. The projections give bijections $A \to A'$ and $B \to B'$, and the injections $f$ and $g$ carry over to injections $A' \to B'$ and $B' \to A'$. Applying the theorem to $A'$ and $B'$ yields $A' \mathrel{\text{bij}} B'$, and composing with the projections gives $A \mathrel{\text{bij}} B$.
