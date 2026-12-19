---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q42"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 42
question_label: "Exercise 42"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to prove Pascal's identity: $C(n, r) = C(n-1, r) + C(n-1, r-1)$ when $n$ and $r$ are positive integers with $r < n$. [Hint: Use the identity $(1 + x)^n = (1 + x)^{n-1} + x(1 + x)^{n-1}$.]

## Hint

Compare coefficients of $x^r$ on both sides of $(1 + x)^n = (1 + x)(1 + x)^{n-1}$.

## Solution

By the binomial theorem, $C(n, r)$ is the coefficient of $x^r$ in $(1 + x)^n$. Now
$$(1 + x)^n = (1 + x)^{n-1} + x(1 + x)^{n-1}.$$
The coefficient of $x^r$ on the right is the coefficient of $x^r$ in $(1 + x)^{n-1}$ plus the coefficient of $x^{r-1}$ in $(1 + x)^{n-1}$, that is, $C(n-1, r) + C(n-1, r-1)$. Since both sides are the same polynomial, the coefficients of $x^r$ agree:
$$C(n, r) = C(n-1, r) + C(n-1, r-1).$$
