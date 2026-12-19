---
id: dm1-notes-rosen-discrete-math-8e-c0661-q17
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 17
question_label: Exercise 17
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
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q179
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q179
---

## Problem

(Requires calculus)

a) Show that the relation $R$ on the set of all differentiable functions from $\mathbb{R}$ to $\mathbb{R}$ consisting of all pairs $(f, g)$ such that $f'(x) = g'(x)$ for all real numbers $x$ is an equivalence relation.

b) Which functions are in the same equivalence class as the function $f(x) = x^2$?

## Hint

For part a), the relation compares the derivative, a single value attached to each function. For part b), two functions with the same derivative differ by a constant (mean value theorem).

## Solution

a) Let $D(f) = f'$ denote the derivative. Then $(f, g) \in R$ exactly when $D(f) = D(g)$ as functions.

- **Reflexive:** $D(f) = D(f)$.
- **Symmetric:** if $D(f) = D(g)$, then $D(g) = D(f)$.
- **Transitive:** if $D(f) = D(g)$ and $D(g) = D(h)$, then $D(f) = D(h)$.

Therefore $R$ is an equivalence relation.

b) For $f(x) = x^2$ we have $f'(x) = 2x$. A differentiable function $g$ satisfies $g'(x) = 2x$ for all $x$ exactly when $(g - f)'(x) = 0$ for all $x$, which by the mean value theorem means $g - f$ is constant. So the class of $f$ is
$$\boxed{\{g \mid g(x) = x^2 + C \text{ for some } C \in \mathbb{R}\}}.$$
