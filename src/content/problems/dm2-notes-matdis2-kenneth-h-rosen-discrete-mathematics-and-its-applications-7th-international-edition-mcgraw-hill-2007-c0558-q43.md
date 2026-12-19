---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q43"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 43
question_label: "Exercise 43"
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

Use generating functions to prove Vandermonde's identity: $C(m + n, r) = \sum_{k=0}^{r} C(m, r - k)C(n, k)$, whenever $m$, $n$, and $r$ are nonnegative integers with $r$ not exceeding either $m$ or $n$. [Hint: Look at the coefficient of $x^r$ in both sides of $(1 + x)^{m+n} = (1 + x)^m(1 + x)^n$.]

## Hint

Expand both sides with the binomial theorem and equate coefficients of $x^r$.

## Solution

By the binomial theorem,
$$(1 + x)^{m+n} = \sum_{r \ge 0} C(m+n, r)x^r.$$
On the other hand,
$$(1 + x)^m(1 + x)^n = \left(\sum_{i \ge 0} C(m, i)x^i\right)\left(\sum_{j \ge 0} C(n, j)x^j\right).$$
The coefficient of $x^r$ in this product is $\sum_{k=0}^{r} C(m, r - k)C(n, k)$ (take $j = k$ and $i = r - k$). Since $(1 + x)^{m+n} = (1 + x)^m(1 + x)^n$, the coefficients of $x^r$ agree:
$$C(m+n, r) = \sum_{k=0}^{r} C(m, r-k)C(n, k).$$
