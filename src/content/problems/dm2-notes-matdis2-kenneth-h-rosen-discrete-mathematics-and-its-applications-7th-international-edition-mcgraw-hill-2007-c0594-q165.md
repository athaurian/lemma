---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q165
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 165
question_label: Exercise 3
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q03
---
## Problem

Which of these relations on the set of all functions from $\mathbb{Z}$ to $\mathbb{Z}$ are equivalence relations? Determine the properties of an equivalence relation that the others lack.

a) $\{(f, g) \mid f(1) = g(1)\}$

b) $\{(f, g) \mid f(0) = g(0) \text{ or } f(1) = g(1)\}$

c) $\{(f, g) \mid f(x) - g(x) = 1 \text{ for all } x \in \mathbb{Z}\}$

d) $\{(f, g) \mid \text{for some } C \in \mathbb{Z}, \text{ for all } x \in \mathbb{Z}, f(x) - g(x) = C\}$

e) $\{(f, g) \mid f(0) = g(1) \text{ and } f(1) = g(0)\}$

## Hint

For a relation defined by an equation between $f$ and $g$, test the equation with $g = f$ (reflexivity), with $f$ and $g$ swapped (symmetry), and with a third function $h$ chained through $g$ (transitivity).

## Solution

a) Equivalence relation. It is reflexive ($f(1) = f(1)$), symmetric ($f(1) = g(1)$ implies $g(1) = f(1)$), and transitive (equality is transitive). The classes are $\{f : f(1) = k\}$ for $k \in \mathbb{Z}$.

b) Not an equivalence relation. It is reflexive and symmetric, but not transitive: take $f(0) = 0, f(1) = 1$, $g(0) = 0, g(1) = 0$, $h(0) = 1, h(1) = 0$. Then $f\,R\,g$ because $f(0) = g(0)$, and $g\,R\,h$ because $g(1) = h(1)$, but $f$ and $h$ agree at neither $0$ nor $1$.

c) Not an equivalence relation. Not reflexive, since $f(x) - f(x) = 0 \ne 1$. Not symmetric, since $f(x) - g(x) = 1$ gives $g(x) - f(x) = -1$. Not transitive, since $1 + 1 = 2 \ne 1$.

d) Equivalence relation. Reflexivity uses $C = 0$, symmetry uses $-C$, and transitivity uses $C_1 + C_2$. The classes are the sets of functions that differ from a given one by a constant: $[f] = \{f + C : C \in \mathbb{Z}\}$, where $(f + C)(x) = f(x) + C$.

e) Not an equivalence relation. It is symmetric, but not reflexive: $f(0) = f(1)$ is required, which fails for $f(0) = 0$, $f(1) = 1$. It is not transitive either: with $f = (0, 1)$, $g = (1, 0)$, $h = (0, 1)$ (values at $0$ and $1$), $f\,R\,g$ and $g\,R\,h$, but $f\,R\,h$ would require $f(0) = h(1)$, that is, $0 = 1$.
