---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q152"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 152
question_label: "Exercise 25"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Algorithm 1 to find the transitive closures of these relations on $\{1, 2, 3, 4\}$.

a) $\{(1, 2), (2, 1), (2, 3), (3, 4), (4, 1)\}$

b) $\{(2, 1), (2, 3), (3, 1), (3, 4), (4, 1), (4, 3)\}$

c) $\{(1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)\}$

d) $\{(1, 1), (1, 4), (2, 1), (2, 3), (3, 1), (3, 2), (3, 4), (4, 2)\}$

## Hint

Algorithm 1 computes $R^{*} = R \cup R^2 \cup R^3 \cup R^4$ by repeated Boolean multiplication, which amounts to collecting all pairs joined by a directed path.

## Solution

Since $R^{*} = R \cup R^2 \cup R^3 \cup R^4$ is the set of pairs $(x, y)$ for which a directed path from $x$ to $y$ exists, I record the paths that matter in each part.

a) The cycles $1 \to 2 \to 1$ and $1 \to 2 \to 3 \to 4 \to 1$ make all four vertices mutually reachable. Hence

$$R^{*} = \{1, 2, 3, 4\} \times \{1, 2, 3, 4\}.$$

b) The cycle $3 \to 4 \to 3$ makes $3$ and $4$ mutually reachable, and $2 \to 3$ lets $2$ reach both of them. Vertex $1$ has no outgoing edge, and $2$, $3$, $4$ all reach it. Hence

$$R^{*} = \{(2, 1), (2, 3), (2, 4), (3, 1), (3, 3), (3, 4), (4, 1), (4, 3), (4, 4)\}.$$

c) The relation is already transitive: $1 \to 2 \to 3$ gives $(1, 3)$, $1 \to 2 \to 4$ gives $(1, 4)$, $1 \to 3 \to 4$ gives $(1, 4)$, and $2 \to 3 \to 4$ gives $(2, 4)$, all of which are already present. Hence

$$R^{*} = R = \{(1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)\}.$$

d) The cycle $1 \to 4 \to 2 \to 1$ passes through $1$, $4$ and $2$, and $2 \to 3 \to 1$ connects $3$ to them. Hence every vertex reaches every other vertex and

$$R^{*} = \{1, 2, 3, 4\} \times \{1, 2, 3, 4\}.$$
