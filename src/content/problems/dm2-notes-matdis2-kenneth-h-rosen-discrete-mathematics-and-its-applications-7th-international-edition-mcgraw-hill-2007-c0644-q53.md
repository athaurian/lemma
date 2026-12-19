---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q53"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 53
question_label: "9.6 #53"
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

53. Verify that $(\mathbf{Z}^{+} \times \mathbf{Z}^{+}, \preceq)$ is a well-ordered set, where $\preceq$ is lexicographic order, as claimed in Example 8.

## Hint

Well-ordered means totally ordered and every nonempty subset has a least element. For the least element, minimize the first coordinate over the subset, then the second coordinate among the elements with that first coordinate.

## Solution

The order is total: for $(a, b)$ and $(c, d)$, either $a < c$, or $c < a$, or $a = c$ and then $b \le d$ or $d \le b$.

Now let $T \subseteq \mathbf{Z}^{+} \times \mathbf{Z}^{+}$ be nonempty. The set of first coordinates of elements of $T$ is a nonempty subset of $\mathbf{Z}^{+}$, so it has a least element $a_0$. The set of second coordinates of elements of $T$ with first coordinate $a_0$ is a nonempty subset of $\mathbf{Z}^{+}$, so it has a least element $b_0$.

Then $(a_0, b_0)$ is the least element of $T$: for any $(x, y) \in T$, $a_0 \le x$, and if $a_0 < x$ then $(a_0, b_0) \prec (x, y)$, while if $x = a_0$ then $b_0 \le y$ and $(a_0, b_0) \preceq (x, y)$.

Hence every nonempty subset has a least element and the set is well-ordered.
