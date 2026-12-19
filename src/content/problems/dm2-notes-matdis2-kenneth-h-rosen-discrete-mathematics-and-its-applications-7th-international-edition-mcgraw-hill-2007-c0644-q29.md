---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q29"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 29
question_label: "9.6 #29"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

29. What is the covering relation of the partial ordering $\{(A, B) \mid A \subseteq B\}$ on the power set of $S$, where $S = \{a, b, c\}$?

## Hint

$A$ is covered by $B$ when $B$ is obtained from $A$ by adding exactly one element. Adding two or more would leave a set strictly in between.

## Solution

$A$ is covered by $B$ exactly when $B = A \cup \{x\}$ for some $x \in S \setminus A$. Thus the covering relation consists of all pairs

$$(A, A \cup \{x\}) \quad \text{with } A \subseteq S \text{ and } x \in S \setminus A.$$

Concretely, $\emptyset$ is covered by the three singletons, each singleton $\{x\}$ is covered by the three two-element sets that contain it, and each two-element set is covered by $S$. For example $\{a\}$ is covered by $\{a, b\}$ and $\{a, c\}$.
