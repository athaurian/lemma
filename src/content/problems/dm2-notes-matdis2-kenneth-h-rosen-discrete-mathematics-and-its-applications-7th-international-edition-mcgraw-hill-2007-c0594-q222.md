---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q222
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 222
question_label: Exercise 60
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q60
---
## Problem

a) Let $R$ be the relation on the set of functions from $\mathbb{Z}^+$ to $\mathbb{Z}^+$ such that $(f, g)$ belongs to $R$ if and only if $f$ is $\Theta(g)$ (see Section 3.2). Show that $R$ is an equivalence relation.

b) Describe the equivalence class containing $f(n) = n^2$ for the equivalence relation of part (a).

## Hint

$f$ is $\Theta(g)$ exactly when $f$ is $O(g)$ and $g$ is $O(f)$, that is, when each function is bounded by a constant multiple of the other for large $n$.

## Solution

a) Reflexive: $f(n) \le 1 \cdot f(n)$ for all $n$, so $f$ is $\Theta(f)$. Symmetric: $f$ is $\Theta(g)$ means $f$ is $O(g)$ and $g$ is $O(f)$, a statement unchanged when $f$ and $g$ are interchanged. Transitive: if $f$ is $O(g)$ and $g$ is $O(h)$, then $f$ is $O(h)$, and the same holds for the reverse inequalities, so $f$ is $\Theta(g)$ and $g$ is $\Theta(h)$ imply $f$ is $\Theta(h)$.

b) The class of $n^2$ consists of all functions $g : \mathbb{Z}^+ \to \mathbb{Z}^+$ for which there are positive constants $c_1, c_2$ and $n_0$ with
$$c_1 n^2 \le g(n) \le c_2 n^2 \quad \text{for all } n \ge n_0.$$
Examples are $3n^2$, $n^2 + 5n$, $100n^2$, and $\lfloor n^2/2 \rfloor + 7$.
