---
id: dm1-notes-rosen-discrete-math-8e-c0661-q60
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 60
question_label: Exercise 60
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
- asymptotic-notation
difficulty: 3
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
references:
- kind: section
  label: Section 3.2
  source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
  page: 240
  excerpt: 3.2.2 Big-O Notation The growth of functions is often described using a special notation. Deﬁnition 1 describes this notation.
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q222
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q222
---

## Problem

a) Let $R$ be the relation on the set of functions from $\mathbb{Z}^+$ to $\mathbb{Z}^+$ such that $(f, g)$ belongs to $R$ if and only if $f$ is $\Theta(g)$ (see Section 3.2). Show that $R$ is an equivalence relation.

b) Describe the equivalence class containing $f(n) = n^2$ for the equivalence relation of part (a).

## Hint

$f$ is $\Theta(g)$ when there are positive constants $c_1, c_2$ and a threshold $n_0$ with $c_1 g(n) \le f(n) \le c_2 g(n)$ for all $n \ge n_0$. The relation compares growth rates, so check that the three properties are the usual ones for an equality of growth rate.

## Solution

a) $f$ is $\Theta(g)$ exactly when there are positive constants $c_1, c_2$ and an $n_0$ such that $c_1 g(n) \le f(n) \le c_2 g(n)$ for all $n \ge n_0$.

- **Reflexive:** $1 \cdot f(n) \le f(n) \le 1 \cdot f(n)$, so $f$ is $\Theta(f)$.
- **Symmetric:** if $c_1 g(n) \le f(n) \le c_2 g(n)$ for $n \ge n_0$, then $\frac{1}{c_2} f(n) \le g(n) \le \frac{1}{c_1} f(n)$ for $n \ge n_0$, so $g$ is $\Theta(f)$.
- **Transitive:** if $f$ is $\Theta(g)$ with constants $c_1, c_2$ and $g$ is $\Theta(h)$ with constants $d_1, d_2$, then $c_1 d_1 h(n) \le f(n) \le c_2 d_2 h(n)$ for large $n$, so $f$ is $\Theta(h)$.

b) The class of $n^2$ is the set of functions $g\colon \mathbb{Z}^+ \to \mathbb{Z}^+$ that grow quadratically, that is, the functions for which there are positive constants $c_1, c_2$ and an $n_0$ with
$$\boxed{c_1 n^2 \le g(n) \le c_2 n^2 \quad \text{for all } n \ge n_0}.$$
For example, $3n^2 + 5n$ and $\frac{n^2}{10}$ are in the class, while $n^2 \log n$ is not, because it is not bounded above by any constant multiple of $n^2$.
