---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q169"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0144-q168
has_diagram: false
has_illegible: false
---

## Problem

43. a) Give an example to show that the inclusion in part (b) in Exercise 42 may be proper.

b) Show that if $f$ is one-to-one, the inclusion in part (b) in Exercise 42 is an equality.

## Hint

For (a), make two disjoint subsets map to the same element. For (b), if $y$ is in both images, it comes from some $x_1 \in S$ and some $x_2 \in T$; injectivity forces $x_1 = x_2$.

## Solution

a) Let $A = \{1, 2\}$, $B = \{1\}$, $f(1) = f(2) = 1$, $S = \{1\}$, $T = \{2\}$. Then $S \cap T = \emptyset$, so $f(S \cap T) = \emptyset$, while $f(S) \cap f(T) = \{1\} \cap \{1\} = \{1\}$: the inclusion is proper.

b) Assume $f$ is one-to-one. By Exercise 42b only $f(S) \cap f(T) \subseteq f(S \cap T)$ remains to be shown. Let $y \in f(S) \cap f(T)$. Then $y = f(x_1)$ for some $x_1 \in S$ and $y = f(x_2)$ for some $x_2 \in T$. Since $f(x_1) = f(x_2)$ and $f$ is one-to-one, $x_1 = x_2$, so this element lies in $S \cap T$ and $y \in f(S \cap T)$. Hence equality.
