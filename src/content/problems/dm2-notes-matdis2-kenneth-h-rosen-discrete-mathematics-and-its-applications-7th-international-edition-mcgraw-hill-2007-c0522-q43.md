---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q43"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 43
question_label: "Exercise 43"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $k$ is as chosen in Exercise 41, then
$$R(n) = \sum_{i=1}^{k} i2^{i-1} - (t_k - n)2^{k-1}.$$

## Hint

Sum the differences from Exercise 42 from $n+1$ up to $t_k$, and first evaluate $R(t_k)$.

## Solution

First note that $R(t_k) = \sum_{i=1}^{k} i2^{i-1}$: for $k = 1$, $R(1) = 1$; and for $k \ge 2$, $t_k = t_{k-1} + k$ and all the integers $t_{k-1} + 1, \ldots, t_k$ have parameter $k$, so by Exercise 42,
$$R(t_k) = R(t_{k-1}) + k \cdot 2^{k-1} = \sum_{i=1}^{k-1} i2^{i-1} + k2^{k-1} = \sum_{i=1}^{k} i2^{i-1}.$$

Now $t_{k-1} < n \le t_k$, so every integer $j$ with $n < j \le t_k$ has parameter $k$, and Exercise 42 gives $R(j) - R(j-1) = 2^{k-1}$. Summing,
$$R(t_k) - R(n) = (t_k - n)2^{k-1},$$
and therefore
$$R(n) = \sum_{i=1}^{k} i2^{i-1} - (t_k - n)2^{k-1}.$$
