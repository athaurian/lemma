---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q42"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 42
question_label: "Exercise 42"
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

Show that if $k$ is as chosen in Exercise 41, then $R(n) - R(n-1) = 2^{k-1}$.

## Hint

Compare the recurrence for $n$ with the recurrence for $n - 1$ and induct on $n$.

## Solution

We prove $R(n) - R(n-1) = 2^{k-1}$ by induction on $n$, where $k$ is the parameter for $n$, that is, $t_{k-1} < n \le t_k$ with $t_k = k(k+1)/2$.

Base case: $n = 1$, $k = 1$, and $R(1) - R(0) = 1 = 2^0$.

Inductive step: let $n > t_{k-1} + 1$, so that $n - 1$ has the same parameter $k$. By the recurrence,
$$R(n) - R(n-1) = 2(R(n-k) - R(n-1-k)) = 2 \cdot 2^{k-2} = 2^{k-1},$$
where the induction hypothesis applies because $t_{k-2} < n - k \le t_{k-1}$.

If instead $n = t_{k-1} + 1$, then $n - 1$ has parameter $k - 1$, and
$$R(n) - R(n-1) = (2R(n-k) + 2^k - 1) - (2R(n-k) + 2^{k-1} - 1) = 2^{k-1},$$
since $n - 1 - (k - 1) = n - k$.
