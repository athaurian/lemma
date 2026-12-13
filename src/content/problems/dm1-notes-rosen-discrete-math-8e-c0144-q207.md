---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q207"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 81
question_label: "81"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

81. a) Show that if a set $S$ has cardinality $m$, where $m$ is a positive integer, then there is a one-to-one correspondence between $S$ and the set $\{1, 2, \ldots, m\}$.

b) Show that if $S$ and $T$ are two sets each with $m$ elements, where $m$ is a positive integer, then there is a one-to-one correspondence between $S$ and $T$.

## Hint

For (a), enumerate the elements of $S$ and map the $i$th element to $i$. For (b), go through $\{1, \ldots, m\}$ in both directions and compose the bijections.

## Solution

a) Since $S$ has $m$ elements, we can list them without repetition: $S = \{s_1, s_2, \ldots, s_m\}$. Define $f : S \to \{1, \ldots, m\}$ by $f(s_i) = i$. Distinct elements get distinct indices (one-to-one), and every $i$ is hit (onto). Hence $f$ is a one-to-one correspondence.

b) By part (a) there are bijections $f : S \to \{1, \ldots, m\}$ and $h : T \to \{1, \ldots, m\}$. Then $h^{-1} \circ f : S \to T$ is a composition of bijections, hence a bijection (one-to-one correspondence) between $S$ and $T$.
