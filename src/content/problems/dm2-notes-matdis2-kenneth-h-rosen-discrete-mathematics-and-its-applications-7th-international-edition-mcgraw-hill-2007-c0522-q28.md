---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q28"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 28
question_label: "Exercise 28"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the Fibonacci numbers satisfy the recurrence relation $f_n = 5f_{n-4} + 3f_{n-5}$ for $n = 5, 6, 7, \ldots$, together with the initial conditions $f_0 = 0$, $f_1 = 1$, $f_2 = 1$, $f_3 = 2$, and $f_4 = 3$. Use this recurrence relation to show that $f_{5n}$ is divisible by 5, for $n = 1, 2, 3, \ldots$.

## Hint

Use $f_n = f_{n-1} + f_{n-2}$ repeatedly to rewrite $f_n$ in terms of $f_{n-4}$ and $f_{n-5}$.

## Solution

Using the Fibonacci recurrence repeatedly,
$$f_n = f_{n-1} + f_{n-2} = 2f_{n-2} + f_{n-3} = 3f_{n-3} + 2f_{n-4} = 5f_{n-4} + 3f_{n-5}.$$

For the divisibility, $f_5 = 5f_1 + 3f_0 = 5$ is divisible by 5. If $5 \mid f_{5n}$, then
$$f_{5(n+1)} = f_{5n+5} = 5f_{5n+1} + 3f_{5n}$$
is divisible by 5 as well. By induction, $5 \mid f_{5n}$ for every $n \ge 1$.
