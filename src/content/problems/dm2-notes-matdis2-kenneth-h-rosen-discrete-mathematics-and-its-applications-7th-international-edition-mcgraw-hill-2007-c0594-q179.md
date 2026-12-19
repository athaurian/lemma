---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q179
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 179
question_label: Exercise 17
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
- dm1-notes-rosen-discrete-math-8e-c0661-q17
---
## Problem

(Requires calculus)

a) Show that the relation $R$ on the set of all differentiable functions from $\mathbb{R}$ to $\mathbb{R}$ consisting of all pairs $(f, g)$ such that $f'(x) = g'(x)$ for all real numbers $x$ is an equivalence relation.

b) Which functions are in the same equivalence class as the function $f(x) = x^2$?

## Hint

Two differentiable functions have equal derivatives exactly when they differ by a constant, by the mean value theorem.

## Solution

a) Reflexive: $f'(x) = f'(x)$. Symmetric: $f' = g'$ implies $g' = f'$. Transitive: $f' = g'$ and $g' = h'$ imply $f' = h'$.

b) If $g$ is in the class of $x^2$, then $(x^2 - g(x))' = 0$ for all $x$, so by the mean value theorem $x^2 - g(x) = C$ is constant, that is, $g(x) = x^2 + C$. Conversely every $x^2 + C$ has derivative $2x$. Hence the class is $\{x^2 + C : C \in \mathbb{R}\}$.
