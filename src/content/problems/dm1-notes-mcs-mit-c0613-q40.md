---
id: "dm1-notes-mcs-mit-c0613-q40"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 40
question_label: "14.40"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 660)"
has_diagram: false
---

## Problem

(a) Indicate which of the following asymptotic relations below on the set of nonnegative real-valued functions are equivalence relations (E), strict partial orders (S), weak partial orders (W), or none of the above (N).

(i) $f = o(g)$, the "little Oh" relation.

(ii) $f = O(g)$, the "big Oh" relation.

(iii) $f \sim g$, the "asymptotically equal" relation.

(iv) $f = \Theta(g)$, the "Theta" relation.

(v) $f = O(g)$ AND NOT$(g = O(f))$.

(b) Indicate the implications among the items (i)--(v) in part (a). For example, item (i) IMPLIES item (ii).

Briefly explain your answers.

## Hint

Check each relation for reflexivity, symmetry, antisymmetry and transitivity on nonnegative functions. For the implications, note that $o$ is the strict version of $O$, and $\sim$ is the strict-but-symmetric refinement of $\Theta$.

## Solution

(a) The classifications:

(i) $f=o(g)$: S. It is irreflexive ($f/f=1$) and transitive ($f/g\to0$, $g/h\to0$ imply $f/h\to0$).

(ii) $f=O(g)$: N. It is reflexive and transitive but neither symmetric nor antisymmetric. For $f=n$, $g=n^2$ we have $f=O(g)$ but not conversely, and for $f=n$, $g=2n$ we have $f=O(g)$ and $g=O(f)$ while $f \ne g$. It is a preorder, not a partial order.

(iii) $f\sim g$: E. $f\sim f$, symmetry is clear, and $f\sim g, g\sim h$ imply $f/h = (f/g)(g/h) \to 1$.

(iv) $f=\Theta(g)$: E. It is exactly $f=O(g)$ and $g=O(f)$, which is reflexive, symmetric and transitive.

(v) $f=O(g)$ and not $g=O(f)$: S. It is irreflexive (because $f=O(f)$), transitive (if $f=O(g), g=O(h)$ and $h=O(f)$ then $h=O(g)$, contradiction), hence asymmetric.

(b) The implications:

- (i) IMPLIES (ii): $f=o(g)$ means $f/g \to 0$, so the ratio is bounded.
- (i) IMPLIES (v): if $f=o(g)$ then $f=O(g)$, while $g=O(f)$ would force $g/f$ bounded, contradicting $g/f \to \infty$.
- (iii) IMPLIES (iv): if $f/g \to 1$ then both ratios are bounded.
- (iv) IMPLIES (ii): $\Theta$ means $O$ in both directions.
- (v) IMPLIES (ii): by definition.

None of the other implications hold: (ii) does not imply (v) ($f=n$, $g=2n$), (v) does not imply (i) ($f(n)=n^2$ for odd $n$ and $n$ for even $n$, $g=n^2$), (iv) does not imply (iii) ($f=2n^2$, $g=n^2$), and (iii) and (v) are mutually exclusive.
