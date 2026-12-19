---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q28"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 28
question_label: "9.6 #28"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q28.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

28. What is the covering relation of the partial ordering $\{(a, b) \mid a \text{ divides } b\}$ on $\{1, 2, 3, 4, 6, 12\}$?

## Hint

$x$ is covered by $y$ when $x \mid y$ and there is no third element $z$ of the set with $x \mid z \mid y$. Equivalently here, $y/x$ is prime and no intermediate divisor belongs to the set.

## Solution

Going upward one prime factor at a time inside the set:

- $1$ is covered by $2$ and by $3$.
- $2$ is covered by $4$ and by $6$.
- $3$ is covered by $6$.
- $4$ is covered by $12$.
- $6$ is covered by $12$.

Hence the covering relation is

$$\{(1, 2), (1, 3), (2, 4), (2, 6), (3, 6), (4, 12), (6, 12)\}.$$
