---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q352"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f$ be continuous and strictly increasing on $[0, \infty)$ with $f(0) = 0$ and $f(x) \to \infty$ as $x \to \infty$. Use geometric reasoning to establish **Young's Inequality**. For $a > 0$, $b > 0$,

$$ab \le \int_0^a f(x)\,dx + \int_0^b f^{-1}(y)\,dy$$

What is the condition for equality?

## Hint

Draw the graph of $f$ in the first quadrant and compare the rectangle $[0,a] \times [0,b]$ with the two regions cut off by the graph.

## Solution

Because $f$ is strictly increasing and onto $[0, \infty)$, its graph passes through the origin and divides the first quadrant into two regions.

The rectangle $[0,a] \times [0,b]$ has area $ab$. It is contained in the union of two regions:

- the region below the graph over $[0,a]$, of area $\int_0^a f(x)\,dx$.
- the region left of the graph over $[0,b]$, of area $\int_0^b f^{-1}(y)\,dy$.

Indeed, any point $(x, y)$ of the rectangle has $x \le a$ and $y \le b$. If $y \le f(x)$ it lies in the first region. If $y > f(x)$, then $x = f^{-1}(f(x)) < f^{-1}(y)$, so the point lies left of the graph, and $y \le b$ places it in the second region. Either way it is covered. Hence
$$ab \le \int_0^a f(x)\,dx + \int_0^b f^{-1}(y)\,dy.$$

The graph separates the two regions, so they are disjoint and their areas add. Equality holds exactly when their union is the rectangle itself. If $b > f(a)$, the second region contains points with $x > a$, so the union is strictly larger than the rectangle. If $b < f(a)$, the corner point $(a, b)$ lies in neither region, so the rectangle is not covered. Hence equality holds exactly when $b = f(a)$.

$$\boxed{ab \le \int_0^a f(x)\,dx + \int_0^b f^{-1}(y)\,dy, \quad \text{with equality exactly when } b = f(a)}$$
