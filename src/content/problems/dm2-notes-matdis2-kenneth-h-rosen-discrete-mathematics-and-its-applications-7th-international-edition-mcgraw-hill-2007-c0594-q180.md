---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q180
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 180
question_label: Exercise 18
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
- dm1-notes-rosen-discrete-math-8e-c0661-q18
---
## Problem

(Requires calculus)

a) Let $n$ be a positive integer. Show that the relation $R$ on the set of all polynomials with real-valued coefficients consisting of all pairs $(f, g)$ such that $f^{(n)}(x) = g^{(n)}(x)$ is an equivalence relation. [Here $f^{(n)}(x)$ is the $n$th derivative of $f(x)$.]

b) Which functions are in the same equivalence class as the function $f(x) = x^4$, where $n = 3$?

## Hint

The $n$th derivative map is a function, so this is the "same image" relation of Exercise 9.

## Solution

a) $R$ relates $f$ and $g$ exactly when the map $f \mapsto f^{(n)}$ takes the same value on them. Hence it is reflexive, symmetric, and transitive.

b) $(x^4)''' = 24x$. If $g''' = 24x$, integrate three times: $g'' = 12x^2 + c_1$, $g' = 4x^3 + c_1x + c_2$, and $g = x^4 + ax^2 + bx + c$ with $a = c_1/2$, $b = c_2$, $c = c_3$. Conversely every polynomial of this form has third derivative $24x$. Hence the class is $\{x^4 + ax^2 + bx + c : a, b, c \in \mathbb{R}\}$.
