---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q203"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 57
question_label: "Sample Test 57"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q203.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Taylor polynomial of order 4 based at 1 for $f(x) = 1/(x+1)$.

## Hint

Compute the first four derivatives at $x = 1$ and form $\sum_{k=0}^{4}\frac{f^{(k)}(1)}{k!}(x-1)^k$.

## Solution

The derivatives of $f(x) = (x+1)^{-1}$ are
$$f'(x) = -(x+1)^{-2}, \quad f''(x) = 2(x+1)^{-3}, \quad f'''(x) = -6(x+1)^{-4}, \quad f^{(4)}(x) = 24(x+1)^{-5}.$$
At $x = 1$:
$$f(1) = \frac{1}{2}, \quad f'(1) = -\frac{1}{4}, \quad f''(1) = \frac{1}{4}, \quad f'''(1) = -\frac{3}{8}, \quad f^{(4)}(1) = \frac{3}{4}.$$
The Taylor polynomial of order 4 is
$$P_4(x) = \frac{1}{2} - \frac{1}{4}(x-1) + \frac{1}{8}(x-1)^2 - \frac{1}{16}(x-1)^3 + \frac{1}{32}(x-1)^4.$$
In general $f^{(k)}(1) = \frac{(-1)^k k!}{2^{k+1}}$, so the coefficient of $(x-1)^k$ is $\frac{(-1)^k}{2^{k+1}}$.
