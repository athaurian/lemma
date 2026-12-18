---
id: "dm1-notes-mcs-mit-c0264-q039"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 39
question_label: "7.39"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 297-298 / book pp. 289-290)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Figures 7.13 and 7.14 belong to Problem 7.40 on the same pages and are not part of this problem."
references:
  - kind: definition
    label: Definition 7.6.8
    source: md_01/refs/mcs_mit.pdf
    page: 253
    excerpt: 'Definition 7.6.8. The set RecTr of recursive trees is defined recursively. For T 2 BBTr, Base case: (T 2 Leaves). T 2 RecTr. Constructor case: (T 2 Branching). If left.T /; right.T / 2 RecTr, and these two trees have no subtree in common, that is, Subtrs.left.T // \ Subtrs.right.T // D ;; then T is in RecTr.'

---

## Problem

For $T \in \text{BBTr}$, define
$$\mathrm{leaves}(T) := \{S \in \mathrm{Subtrs}(T) \mid S \in \text{Leaves}\}$$
$$\mathrm{internal}(T) := \{S \in \mathrm{Subtrs}(T) \mid S \in \text{Branching}\}.$$

(a) Explain why it follows immediately from the definitions that if $T \in \text{Branching}$,
$$
\mathrm{internal}(T) = \{T\} \cup \mathrm{internal}(\mathrm{left}(T)) \cup \mathrm{internal}(\mathrm{right}(T)), \tag{trnlT}
$$
$$
\mathrm{leaves}(T) = \mathrm{leaves}(\mathrm{left}(T)) \cup \mathrm{leaves}(\mathrm{right}(T)). \tag{lvT}
$$

(b) Prove by structural induction on the definition of RecTr (Definition 7.6.8) that in a recursive tree, there is always one more leaf than there are internal subtrees:

Lemma. If $T \in \text{RecTr}$, then
$$
|\mathrm{leaves}(T)| = 1 + |\mathrm{internal}(T)|. \tag{lf-vs-in}
$$

## Hint

(a) Combine $\mathrm{Subtrs}(T) = \{T\} \cup \mathrm{Subtrs}(\mathrm{left}(T)) \cup \mathrm{Subtrs}(\mathrm{right}(T))$ with the fact that a branching tree is not a leaf. (b) In the constructor case the two subtrees have no subtree in common, so the unions are disjoint.

## Solution

(a) For $T \in \text{Branching}$, Equation 7.27 gives
$$\mathrm{Subtrs}(T) = \{T\} \cup \mathrm{Subtrs}(\mathrm{left}(T)) \cup \mathrm{Subtrs}(\mathrm{right}(T)).$$
Since $T$ is branching, $T \notin \text{Leaves}$, so the leaves among the subtrees are exactly the leaves of the two branches, giving (lvT). Since $T$ is branching, it contributes itself to the internal subtrees, together with the internal subtrees of the branches, giving (trnlT).

(b) Structural induction on $T \in \text{RecTr}$.

Base case: $T$ is a leaf. Then $\mathrm{Subtrs}(T) = \{T\}$, so $\mathrm{leaves}(T) = \{T\}$ and $\mathrm{internal}(T) = \varnothing$, and $1 = 1 + 0$.

Constructor case: $T$ is branching with $L = \mathrm{left}(T)$, $R = \mathrm{right}(T)$ in RecTr, and $\mathrm{Subtrs}(L) \cap \mathrm{Subtrs}(R) = \varnothing$. By the induction hypothesis $|\mathrm{leaves}(L)| = 1 + |\mathrm{internal}(L)|$ and the same for $R$. By (a),
$$|\mathrm{leaves}(T)| = |\mathrm{leaves}(L)| + |\mathrm{leaves}(R)|,$$
because the two sets are disjoint unions from disjoint subtree sets, and
$$|\mathrm{internal}(T)| = 1 + |\mathrm{internal}(L)| + |\mathrm{internal}(R)|.$$
Therefore
$$|\mathrm{leaves}(T)| = (1 + |\mathrm{internal}(L)|) + (1 + |\mathrm{internal}(R)|) = 1 + |\mathrm{internal}(T)|.$$

By structural induction the lemma holds for all $T \in \text{RecTr}$.
