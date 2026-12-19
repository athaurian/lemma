---
id: dm1-notes-rosen-discrete-math-8e-c0661-q03
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 3
question_label: Exercise 3
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 669 / book p. 646)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q165
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q165
---

## Problem

Which of these relations on the set of all functions from $\mathbb{Z}$ to $\mathbb{Z}$ are equivalence relations? Determine the properties of an equivalence relation that the others lack.

a) $\{(f, g) \mid f(1) = g(1)\}$

b) $\{(f, g) \mid f(0) = g(0) \text{ or } f(1) = g(1)\}$

c) $\{(f, g) \mid f(x) - g(x) = 1 \text{ for all } x \in \mathbb{Z}\}$

d) $\{(f, g) \mid \text{for some } C \in \mathbb{Z}, \text{ for all } x \in \mathbb{Z}, f(x) - g(x) = C\}$

e) $\{(f, g) \mid f(0) = g(1) \text{ and } f(1) = g(0)\}$

## Hint

For relations defined by an equation between $f$ and $g$, reflexivity means the equation holds with $g = f$, symmetry means it survives swapping $f$ and $g$, and transitivity means it composes across $f, g, h$.

## Solution

Only a) and d) are equivalence relations.

a) Equivalence relation. $f(1) = f(1)$ gives reflexivity, $f(1) = g(1)$ is symmetric in $f$ and $g$, and $f(1) = g(1) = h(1)$ gives transitivity. The classes are the sets of functions with a fixed value at $1$.

b) Reflexive and symmetric, but not transitive. Take $f(0) = g(0) = 0$, $g(1) = h(1) = 0$, with $f(0) = 0 \neq 1 = h(0)$ and $f(1) = 1 \neq 0 = h(1)$. Then $f \sim g$ and $g \sim h$ but $f \not\sim h$.

c) None of the three properties. $f(x) - f(x) = 0 \neq 1$, so it is not reflexive. It is not symmetric, because $f - g = 1$ gives $g - f = -1$. It is not transitive, because $(f - g) + (g - h) = 2 \neq 1$.

d) Equivalence relation. With $C = 0$ it is reflexive, $C$ changes to $-C$ under symmetry, and the constants add under transitivity ($f - g = C_1$, $g - h = C_2$ give $f - h = C_1 + C_2$). The classes are the sets of functions that pairwise differ by a constant.

e) Reflexive and symmetric, but not transitive. Take $f$ with $f(0) = 0$ and $f(1) = 1$, take $g$ with $g(0) = 1$ and $g(1) = 0$, and take $h$ with $h(0) = 0$ and $h(1) = 1$. Then $f \sim g$ and $g \sim h$, but $f(0) = 0 \neq 1 = h(1)$, so $f \not\sim h$.
