---
id: "dm1-notes-mcs-mit-c0303-q016"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 16
question_label: "8.16"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 330 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 8.1.12
    source: md_01/refs/mcs_mit.pdf
    page: 330

---

## Problem

There are lots of different sizes of infinite sets. For example, starting with the infinite set $\mathbb{N}$ of nonnegative integers, we can build the infinite sequence of sets
$$\mathbb{N} \mathrel{\text{strict}} \operatorname{pow}(\mathbb{N}) \mathrel{\text{strict}} \operatorname{pow}(\operatorname{pow}(\mathbb{N})) \mathrel{\text{strict}} \operatorname{pow}(\operatorname{pow}(\operatorname{pow}(\mathbb{N}))) \mathrel{\text{strict}} \cdots$$
where each set is "strictly smaller" than the next one by Theorem 8.1.12. Let $\operatorname{pow}^{n}(\mathbb{N})$ be the $n$th set in the sequence, and
$$U := \bigcup_{n=0}^{\infty} \operatorname{pow}^{n}(\mathbb{N}).$$
(a) Prove that
$$U \mathrel{\text{surj}} \operatorname{pow}^{n}(\mathbb{N}), \qquad (8.10)$$
for all $n > 0$.

(b) Prove that
$$\operatorname{pow}^{n}(\mathbb{N}) \mathrel{\text{strict}} U$$
for all $n \in \mathbb{N}$.

Now of course, we could take $U, \operatorname{pow}(U), \operatorname{pow}(\operatorname{pow}(U)), \ldots$ and keep on in this way building still bigger infinities indefinitely.

## Hint

For part (a), use inclusion. For part (b), assume a surjection and compose it with the surjection from part (a) at $n+1$.

## Solution

(a) Fix $n > 0$. By definition $U = \bigcup_{m \ge 0} \operatorname{pow}^{m}(\mathbb{N})$, so $\operatorname{pow}^{n}(\mathbb{N}) \subseteq U$. The inclusion map from $\operatorname{pow}^{n}(\mathbb{N})$ to $U$ is total and injective. By Lemma 8.1.3.1, $U \mathrel{\text{surj}} \operatorname{pow}^{n}(\mathbb{N})$.

(b) Fix $n \in \mathbb{N}$. By part (a) applied to $n + 1$, $U \mathrel{\text{surj}} \operatorname{pow}^{n+1}(\mathbb{N})$. Suppose for contradiction that $\operatorname{pow}^{n}(\mathbb{N}) \mathrel{\text{surj}} U$. Composing with the previous surjection using Lemma 8.1.3.2 gives
$$\operatorname{pow}^{n}(\mathbb{N}) \mathrel{\text{surj}} \operatorname{pow}^{n+1}(\mathbb{N}).$$
But $\operatorname{pow}^{n+1}(\mathbb{N}) = \operatorname{pow}(\operatorname{pow}^{n}(\mathbb{N}))$, and Cantor's Theorem 8.1.12 says $\operatorname{pow}^{n}(\mathbb{N}) \mathrel{\text{strict}} \operatorname{pow}^{n+1}(\mathbb{N})$, meaning no such surjection exists. The assumption is false, so $\operatorname{pow}^{n}(\mathbb{N}) \mathrel{\text{strict}} U$.
