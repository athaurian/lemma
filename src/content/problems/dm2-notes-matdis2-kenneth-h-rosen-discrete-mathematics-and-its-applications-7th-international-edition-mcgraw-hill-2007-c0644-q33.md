---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q33"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 33
question_label: "9.6 #33"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q33.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. Answer these questions for the poset $(\{3, 5, 9, 15, 24, 45\}, \mid)$.

a) Find the maximal elements.

b) Find the minimal elements.

c) Is there a greatest element?

d) Is there a least element?

e) Find all upper bounds of $\{3, 5\}$.

f) Find the least upper bound of $\{3, 5\}$, if it exists.

g) Find all lower bounds of $\{15, 45\}$.

h) Find the greatest lower bound of $\{15, 45\}$, if it exists.

## Hint

The order is divisibility. Larger elements sit above their divisors, so maximal elements have no proper multiple in the set and minimal elements have no proper divisor in the set.

## Solution

a) Maximal elements: $24$ and $45$, since neither divides another element.

b) Minimal elements: $3$ and $5$, since no element of the set properly divides them.

c) No greatest element, because $24$ and $45$ are incomparable.

d) No least element, because $3$ and $5$ are incomparable.

e) Upper bounds of $\{3, 5\}$: $15$ and $45$ (the elements divisible by both 3 and 5).

f) Least upper bound of $\{3, 5\}$: $15$, since $15 \mid 45$.

g) Lower bounds of $\{15, 45\}$: $3$, $5$, and $15$.

h) Greatest lower bound of $\{15, 45\}$: $15$.

## Answer

a) $24, 45$  b) $3, 5$  c) no  d) no  e) $15, 45$  f) $15$  g) $3, 5, 15$  h) $15$
