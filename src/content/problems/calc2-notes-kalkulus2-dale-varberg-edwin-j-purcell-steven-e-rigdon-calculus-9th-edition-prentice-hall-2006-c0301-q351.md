---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q351"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q351.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $f$ is continuous and strictly increasing on $[0,1]$ with $f(0) = 0$ and $f(1) = 1$. If $\int_0^1 f(x)\,dx = \frac{2}{5}$, calculate $\int_0^1 f^{-1}(y)\,dy$. Hint: Draw a picture.

## Hint

The graph splits the unit square into two pieces, and the two integrals are the areas of those pieces.

## Solution

Since $f$ is strictly increasing with $f(0) = 0$ and $f(1) = 1$, its graph runs from $(0,0)$ to $(1,1)$ and splits the unit square $[0,1] \times [0,1]$ (area $1$) into two regions.

The region under the graph is the area $\int_0^1 f(x)\,dx = \frac{2}{5}$.

The region above the graph, described by $x$ between $f^{-1}(y)$ and $1$ for $0 \le y \le 1$, has area
$$\int_0^1 \left(1 - f^{-1}(y)\right)dy = 1 - \int_0^1 f^{-1}(y)\,dy.$$

The two areas add up to the square:
$$\int_0^1 f(x)\,dx + \int_0^1 f^{-1}(y)\,dy = 1.$$
Therefore
$$\int_0^1 f^{-1}(y)\,dy = 1 - \frac{2}{5} = \frac{3}{5}.$$

$$\boxed{\int_0^1 f^{-1}(y)\,dy = \frac{3}{5}}$$
