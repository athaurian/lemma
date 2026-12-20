---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q197"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 20
question_label: "Sample Test 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q197.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find where the function $g$, defined by $g(t) = t^3 + 1/t$, is increasing and where it is decreasing. Find the local extreme values of $g$. Find the point of inflection. Sketch the graph.

## Hint

Compute $g'$ and $g''$ on the two branches $t > 0$ and $t < 0$.

## Solution

$g'(t) = 3t^2 - \frac{1}{t^2} = \frac{3t^4 - 1}{t^2} = 0$ when $t = \pm 3^{-1/4} \approx \pm 0.75984$.
- On $(-\infty, -3^{-1/4})$ and $(3^{-1/4}, \infty)$: $g' > 0$ (increasing).
- On $(-3^{-1/4}, 0)$ and $(0, 3^{-1/4})$: $g' < 0$ (decreasing).

Local maximum at $t = -3^{-1/4}$: $g = -4\cdot 3^{-3/4} \approx -1.755$. Local minimum at $t = 3^{-1/4}$: $g = 4\cdot 3^{-3/4} \approx 1.755$.

$g''(t) = 6t + \frac{2}{t^3} = \frac{2(3t^4 + 1)}{t^3}$ has no zero; it changes sign only at $t = 0$, which is not in the domain. Hence the graph has no inflection point (the concavity changes across the vertical asymptote $t = 0$: concave down for $t < 0$, concave up for $t > 0$).
