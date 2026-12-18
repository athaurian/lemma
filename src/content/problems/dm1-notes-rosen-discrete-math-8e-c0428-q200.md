---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q200"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 25
question_label: "6.4 Exercise 25"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q200.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
references:
  - kind: theorem
    label: Theorem 2
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 463
    excerpt: 'THEOREM 2 PASCAL’S IDENTITY Let n and k be positive integers with n ≥ k. Then ( ) ( ) ( ) n+1 n n = + . k k−1 k Proof: We will use a combinatorial proof. Suppose that T is a set(containing n + 1 elements. Let ) subsets of T containing k a be an element in T, and let S = T − {a}. Note that there are n+1 k elements. However, a subset of T with k elements either contains a together with( k −) 1 elements n subsets of of S, or contains k elements of S and does not contain a. Because there are k−1 () ( n ) k − 1 elements of S, there are k−1 subsets of k elements of T that contain a. And there are nk () subsets of k elements of T that do not contain a, because there are nk subsets of k elements of'
  - kind: section
    label: Section 6.3
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 452
    excerpt: 6.3 Permutations and Combinations 429 Extra Examples

---

## Problem

Prove that if $n$ and $k$ are integers with $1 \le k \le n$, then
$$k\binom{n}{k} = n\binom{n-1}{k-1},$$
a) using a combinatorial proof. [Hint: Show that the two sides of the identity count the number of ways to select a subset with $k$ elements from a set with $n$ elements and then an element of this subset.]

b) using an algebraic proof based on the formula for $\binom{n}{r}$ given in Theorem 2 in Section 6.3.

## Hint

For (a) count pairs (subset of size $k$, chosen element) in two orders.

## Solution

a) Count pairs $(A, x)$ where $A$ is a $k$-element subset of an $n$-element set $S$ and $x \in A$. Choosing $A$ first gives $\binom{n}{k}$ sets and then $k$ choices for $x$: $k\binom{n}{k}$. Choosing $x$ first gives $n$ choices and then $k-1$ additional elements from the remaining $n-1$: $n\binom{n-1}{k-1}$.

b) $k\binom{n}{k} = k\frac{n!}{k!(n-k)!} = \frac{n!}{(k-1)!(n-k)!} = n\frac{(n-1)!}{(k-1)!((n-1)-(k-1))!} = n\binom{n-1}{k-1}$.
