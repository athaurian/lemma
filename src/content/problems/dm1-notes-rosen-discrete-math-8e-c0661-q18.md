---
id: dm1-notes-rosen-discrete-math-8e-c0661-q18
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 18
question_label: Exercise 18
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q180
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q180
---

## Problem

(Requires calculus)

a) Let $n$ be a positive integer. Show that the relation $R$ on the set of all polynomials with real-valued coefficients consisting of all pairs $(f, g)$ such that $f^{(n)}(x) = g^{(n)}(x)$ is an equivalence relation. [Here $f^{(n)}(x)$ is the $n$th derivative of $f(x)$.]

b) Which functions are in the same equivalence class as the function $f(x) = x^4$, where $n = 3$?

## Hint

For part a), the $n$th derivative is a single function attached to each polynomial. For part b), integrate $f^{(3)}(x) = 24x$ three times, adding an arbitrary constant at each step.

## Solution

a) Let $D_n(f) = f^{(n)}$ denote the $n$th derivative. Then $(f, g) \in R$ exactly when $D_n(f) = D_n(g)$.

- **Reflexive:** $D_n(f) = D_n(f)$.
- **Symmetric:** if $D_n(f) = D_n(g)$, then $D_n(g) = D_n(f)$.
- **Transitive:** if $D_n(f) = D_n(g)$ and $D_n(g) = D_n(h)$, then $D_n(f) = D_n(h)$.

Therefore $R$ is an equivalence relation.

b) For $n = 3$ and $f(x) = x^4$ we have $f^{(3)}(x) = 24x$. A polynomial $g$ is equivalent to $f$ exactly when $g^{(3)}(x) = 24x$. Integrating three times,
$$g^{(2)}(x) = 12x^2 + A, \qquad g'(x) = 4x^3 + Ax + B, \qquad g(x) = x^4 + \frac{A}{2}x^2 + Bx + C.$$
As $A, B, C$ range over $\mathbb{R}$, the class of $f$ is
$$\boxed{\{g \mid g(x) = x^4 + a x^2 + b x + c \text{ with } a, b, c \in \mathbb{R}\}}.$$
