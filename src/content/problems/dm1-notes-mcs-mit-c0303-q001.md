---
id: "dm1-notes-mcs-mit-c0303-q001"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 1
question_label: "8.1"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 324 / book p. 316)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the set $\{0,1\}^{*}$ of finite binary strings is countable.

## Hint

Find an injection from $\{0,1\}^{*}$ into $\mathbb{N}$, for example by reading a string as a binary numeral with a leading $1$ so that no information about leading zeros is lost.

## Solution

Let $s = s_1 s_2 \cdots s_k$ be a finite binary string (the empty string when $k = 0$). Define
$$f(s) := \text{the integer whose binary numeral is } 1 s_1 s_2 \cdots s_k .$$
Two examples are $f(\varepsilon) = 1$ and $f(01) = 5$. The leading $1$ marks where the string starts, so $f$ is injective: from the binary numeral of $f(s)$ we recover $s$ by deleting the leading $1$.

So $\{0,1\}^{*} \mathrel{\text{inj}} \mathbb{N}$. By Lemma 8.1.3.1, $\mathbb{N} \mathrel{\text{surj}} \{0,1\}^{*}$. Lemma 8.1.9 makes $\{0,1\}^{*}$ countable. Ordering the strings by $f(s)$ produces a list that contains every finite binary string.
