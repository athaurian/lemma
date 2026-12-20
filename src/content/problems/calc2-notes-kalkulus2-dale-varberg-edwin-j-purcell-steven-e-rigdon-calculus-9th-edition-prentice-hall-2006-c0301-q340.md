---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q340"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 33-36, the graph of $y = f(x)$ is shown. Sketch the graph of $y = f^{-1}(x)$ and estimate $(f^{-1})'(3)$.

## Hint

Reflect the given graph across $y = x$, then use $(f^{-1})'(3) = 1/f'(x_0)$ where $f(x_0) = 3$.

## Solution

The graph of $f^{-1}$ is the reflection of the graph of $f$ across the line $y = x$. The curve for Problem 34 is decreasing and convex, with horizontal asymptote $y = 0$ as $x \to \infty$, so its reflection is decreasing with vertical asymptote $x = 0$. Mirroring key points: $(0,1)$ becomes $(1,0)$, $(-1,2.5)$ becomes approximately $(2.5,-1)$.

By Theorem B, $(f^{-1})'(y) = 1/f'(x)$ at the point where $y = f(x)$. From the graph, $f(x) = 3$ at $x_0 \approx -1.5$, where the tangent slope is roughly $-1.3$. Hence
$$(f^{-1})'(3) = \frac{1}{f'(x_0)} \approx \frac{1}{-1.3} \approx -0.8.$$

$$\boxed{(f^{-1})'(3) \approx -0.8}$$
