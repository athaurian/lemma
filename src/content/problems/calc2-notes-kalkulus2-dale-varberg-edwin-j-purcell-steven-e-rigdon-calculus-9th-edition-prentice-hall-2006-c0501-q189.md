---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q189"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 43
question_label: "Sample Test 43"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q189.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

By differentiating the geometric series
$$\frac{1}{1+x} = 1 - x + x^2 - x^3 + x^4 - \cdots, \quad |x| < 1,$$
find a power series that represents $1/(1+x)^2$. What is its interval of convergence?

## Hint

Differentiate both sides term by term inside the interval of convergence, then multiply by $-1$.

## Solution

Differentiate both sides of
$$\frac{1}{1+x} = 1 - x + x^2 - x^3 + x^4 - \cdots$$
term by term for $|x| < 1$:
$$-\frac{1}{(1+x)^2} = -1 + 2x - 3x^2 + 4x^3 - \cdots = \sum_{n=0}^{\infty}(-1)^{n+1}(n+1)x^n.$$
Multiplying by $-1$,
$$\frac{1}{(1+x)^2} = 1 - 2x + 3x^2 - 4x^3 + \cdots = \sum_{n=0}^{\infty}(-1)^n(n+1)x^n.$$
The radius of convergence is $1$ (ratio test: $\frac{n+2}{n+1}|x| \to |x|$). At $x = 1$ and $x = -1$ the terms $(-1)^n(n+1)$ do not tend to $0$, so both endpoints diverge. The interval of convergence is $(-1, 1)$.
