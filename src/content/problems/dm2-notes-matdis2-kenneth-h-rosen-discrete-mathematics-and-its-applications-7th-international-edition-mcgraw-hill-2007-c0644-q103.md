---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q103"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 103
question_label: "Supp. #36"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A relation $R$ on a set $A$ is a **quasi-ordering** on $A$ if $R$ is reflexive and transitive.

36. Let $R$ be the relation on the set of all functions from $\mathbf{Z}^{+}$ to $\mathbf{Z}^{+}$ such that $(f, g)$ belongs to $R$ if and only if $f$ is $O(g)$. Show that $R$ is a quasi-ordering.

## Hint

Use the definition of big-$O$: $f$ is $O(g)$ when $f(n) \le C \, g(n)$ for all large $n$. Reflexivity uses $C = 1$, and transitivity multiplies the two constants.

## Solution

Reflexive: $f(n) \le 1 \cdot f(n)$ for all $n \ge 0$, so $f$ is $O(f)$ with $C = 1$ and $k = 0$.

Transitive: suppose $f$ is $O(g)$ and $g$ is $O(h)$, so $f(n) \le C_1 g(n)$ for $n \ge k_1$ and $g(n) \le C_2 h(n)$ for $n \ge k_2$. Then for $n \ge \max(k_1, k_2)$,

$$f(n) \le C_1 g(n) \le C_1 C_2 h(n),$$

so $f$ is $O(h)$ with constant $C_1 C_2$ and threshold $\max(k_1, k_2)$.

Hence $R$ is reflexive and transitive, that is, a quasi-ordering.
