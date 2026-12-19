---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q39"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 39
question_label: "Exercise 39"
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

Use generating functions to find an explicit formula for the Fibonacci numbers.

## Hint

The Fibonacci numbers satisfy $f_0 = 0$, $f_1 = 1$, and $f_n = f_{n-1} + f_{n-2}$ for $n \ge 2$. Sum the recurrence and solve for $G(x) = \sum f_n x^n$.

## Solution

Let $G(x) = \sum_{n \ge 0} f_n x^n$. Summing $f_n - f_{n-1} - f_{n-2} = 0$ over $n \ge 2$:
$$(G - f_0 - f_1x) - x(G - f_0) - x^2G = 0,$$
so with $f_0 = 0$ and $f_1 = 1$,
$$G(x)(1 - x - x^2) = x,\qquad G(x) = \frac{x}{1 - x - x^2}.$$
The roots of $1 - x - x^2$ are $1/\varphi$ and $1/\psi$, where
$$\varphi = \frac{1 + \sqrt5}{2}, \qquad \psi = \frac{1 - \sqrt5}{2},$$
and $\varphi + \psi = 1$, $\varphi\psi = -1$. Partial fractions give
$$G(x) = \frac{1}{\sqrt5}\left(\frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x}\right) = \sum_{n \ge 0} \frac{\varphi^n - \psi^n}{\sqrt5} x^n.$$
Hence
$$f_n = \frac{1}{\sqrt5}\left[\left(\frac{1 + \sqrt5}{2}\right)^n - \left(\frac{1 - \sqrt5}{2}\right)^n\right].$$
