---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: false
---
## Problem

Find the quadratic polynomial whose graph passes through the points $(0, 0)$, $(-1, 1)$, and $(1, 1)$.

## Hint

The point $(0,0)$ immediately gives the constant term.

## Solution

Let $p(x) = ax^2 + bx + c$. Since $p(0) = 0$ we have $c = 0$. The other two points give

$$\begin{aligned} a - b &= 1 \\ a + b &= 1 \end{aligned}$$

Adding: $2a = 2$, so $a = 1$ and $b = 0$. Hence

$$p(x) = x^2.$$

Check: $0^2 = 0$, $(-1)^2 = 1$, $1^2 = 1$.
