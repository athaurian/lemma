---
id: "dm1-notes-mcs-mit-c0303-q003"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 3
question_label: "8.3"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 324-325 / book pp. 316-317)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Indicate which of the following assertions (there may be more than one) are equivalent to

$$A \mathrel{\text{strict}} \mathbb{N}:$$

- $|A|$ is undefined.
- $A$ is countably infinite.
- $A$ is uncountable.
- $A$ is finite.
- $\mathbb{N} \mathrel{\text{surj}} A$.
- $\forall n \in \mathbb{N}, |A| \ge n$.
- $\forall n \in \mathbb{N}, |A| \le n$.
- $\exists n \in \mathbb{N}: |A| \le n$.
- $\exists n \in \mathbb{N}: |A| < n$.

## Hint

Use the fact that every infinite set surjects onto the countable set $\mathbb{N}$, and that no finite set does.

## Solution

By Definition 8.1.1, $A \mathrel{\text{strict}} \mathbb{N}$ iff $\operatorname{NOT}(A \mathrel{\text{surj}} \mathbb{N})$.

If $A$ is infinite then $A \mathrel{\text{surj}} \mathbb{N}$ by Lemma 8.1.11, since $\mathbb{N}$ is countable. If $A$ is finite then no function from $A$ to $\mathbb{N}$ is surjective, because $\mathbb{N}$ is infinite. So $A \mathrel{\text{strict}} \mathbb{N}$ iff $A$ is finite.

Check each assertion.

- $|A|$ is undefined. The chapter defines $|A|$ only for finite sets, so this is true exactly for infinite $A$. Not equivalent.
- $A$ is countably infinite. This describes an infinite set. Not equivalent.
- $A$ is uncountable. This describes an infinite set. Not equivalent.
- $A$ is finite. Equivalent.
- $\mathbb{N} \mathrel{\text{surj}} A$. By Lemma 8.1.9 this is true iff $A$ is countable, which includes countably infinite $A$. Not equivalent.
- $\forall n \in \mathbb{N}, |A| \ge n$. This fails for every finite $A$ (take $n > |A|$) and expresses that $A$ is infinite. Not equivalent.
- $\forall n \in \mathbb{N}, |A| \le n$. This is true only when $A = \emptyset$, since it fails at $n = 0$ for every nonempty finite $A$. Not equivalent.
- $\exists n \in \mathbb{N}: |A| \le n$. This is true exactly when $A$ is finite, choosing $n = |A|$. Equivalent.
- $\exists n \in \mathbb{N}: |A| < n$. This is true exactly when $A$ is finite, choosing $n = |A| + 1$. Equivalent.

The equivalent assertions are: $A$ is finite, $\exists n \in \mathbb{N}: |A| \le n$, and $\exists n \in \mathbb{N}: |A| < n$.
