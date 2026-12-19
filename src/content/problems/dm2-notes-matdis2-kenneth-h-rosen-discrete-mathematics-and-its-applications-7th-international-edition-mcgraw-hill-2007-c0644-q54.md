---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q54"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 54
question_label: "9.6 #54"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

54. Determine whether each of these posets is well-ordered.

a) $(S, \le)$, where $S = \{10, 11, 12, \ldots\}$

b) $(\mathbf{Q} \cap [0, 1], \le)$ (the set of rational numbers between 0 and 1 inclusive)

c) $(S, \le)$, where $S$ is the set of positive rational numbers with denominators not exceeding 3

d) $(\mathbf{Z}^{-}, \ge)$, where $\mathbf{Z}^{-}$ is the set of negative integers

## Hint

Well-ordered means every nonempty subset has a least element. Look for a nonempty subset with no least element, such as an interval with an open lower end.

## Solution

a) Well-ordered. $S$ is a subset of $\mathbf{Z}^{+}$ shifted by 9, and every nonempty subset of $S$ has a least element since $\mathbf{Z}^{+}$ is well-ordered.

b) Not well-ordered. The subset $(0, 1]$ has no least element, since for every $q > 0$ in it there is $q/2 < q$ also in it.

c) Well-ordered. For each fixed denominator $q \in \{1, 2, 3\}$ the fractions $p/q$ form a set order-isomorphic to $\mathbf{Z}^{+}$. A nonempty subset $X$ meets one of these three well-ordered sets, and the least element of $X$ is the smallest of the (at most three) least elements of the $X \cap \{p/q\}$.

d) Not well-ordered. The whole set $\mathbf{Z}^{-}$ has no least element under $\ge$, since for every $-n$ there is $-n-1$ with $-n-1 \le -n$ and $-n-1 \neq -n$.
