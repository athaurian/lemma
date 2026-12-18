---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q064"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 64
question_label: "64"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: lemma
    label: Lemma 3
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 310
    excerpt: LEMMA 3 If p is a prime and p ∣ a1 a2 ⋯ an , where each ai is an integer, then p ∣ ai for some i.
  - kind: section
    label: Section 4.3
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 294
    excerpt: 4.3 61. Devise an algorithm that, given the binary expansions of the integers a and b, determines whether a > b, a = b, or a < b. 62. How many bit operations does the comparison algorithm from Exercise 61 use when the larger of a and b has n bits in its binary expansion? 63. Estimate the complexity of Algorithm 1 for ﬁnding the base b expansion of an integer n in terms of the number of divisions used. ∗ 64. Show that Algorithm 5 uses O((log m)2 log n) bit operations to ﬁnd bn mod m. 65. Show that Algorithm 4 uses O(q log a) bit operations, assuming that a > d.

---

## Problem

Use mathematical induction to prove Lemma 3 of Section 4.3, which states that if $p$ is a prime and $p \mid a_1 a_2 \cdots a_n$, where $a_i$ is an integer for $i = 1, 2, 3, \ldots, n$, then $p \mid a_i$ for some integer $i$.

## Hint

Basis $n = 1$. In the inductive step split the product as $(a_1 \cdots a_k) a_{k+1}$ and use Euclid's lemma for two factors.

## Solution

Let $P(n)$ be the statement for a positive integer $n$.

**Basis step ($n = 1$).** If $p \mid a_1$, then $p \mid a_i$ for $i = 1$.

**Inductive step.** Assume $P(k)$ and suppose $p \mid a_1 \cdots a_k a_{k+1}$, where $p$ is prime. Since $p \mid (a_1 \cdots a_k)a_{k+1}$, Euclid's lemma for two factors (Lemma 2 of Section 4.3) gives $p \mid a_1 \cdots a_k$ or $p \mid a_{k+1}$. In the first case the inductive hypothesis yields $p \mid a_i$ for some $i \le k$, and in the second $i = k+1$. This proves $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
