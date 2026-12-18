---
id: "dm1-notes-mcs-mit-c0303-q015"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 15
question_label: "8.15"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 329-330 / book pp. 321-322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Prove that if a nonempty set $C$ is countable, then there is a total surjective function $f: \mathbb{N} \to C$.

(b) Conversely, suppose that $\mathbb{N} \mathrel{\text{surj}} D$, that is, there is a not necessarily total surjective function $f: \mathbb{N} \to D$. Prove that $D$ is countable.

## Hint

Split on whether $C$ is finite or countably infinite. For part (b), use that the image of a countable set is countable.

## Solution

(a) If $C$ is finite and nonempty with $m$ elements, write it as $\{c_0, \ldots, c_{m-1}\}$ and define $f(n) := c_{\min(n, m-1)}$. This function is total and hits every element. If $C$ is countably infinite then $C = \{c_0, c_1, c_2, \ldots\}$ by definition. The function $f(n) := c_n$ is total and surjective.

(b) Let $f: \mathbb{N} \to D$ be surjective on a subset of its arguments, and let $\operatorname{dom}(f) \subseteq \mathbb{N}$ be the set of arguments where $f$ is defined. The set $\operatorname{dom}(f)$ is countable, and its image under $f$ is $D$. Corollary 8.1.16(b) states that if $C$ is countable and $C \mathrel{\text{surj}} A$, then $A$ is countable. Applying it to $C = \operatorname{dom}(f)$ and $A = D$ shows that $D$ is countable.
