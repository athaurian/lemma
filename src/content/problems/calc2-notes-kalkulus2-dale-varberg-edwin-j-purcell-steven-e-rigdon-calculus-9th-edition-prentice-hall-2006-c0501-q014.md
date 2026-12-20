---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q014"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 14
question_label: "9.8 Exercise 14"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q014.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

14. $f(x) = x(\sin 2x + \sin 3x)$

## Hint

Expand $\sin 2x$ and $\sin 3x$ with the Maclaurin series of $\sin$, add them, then multiply by $x$.

## Solution

Use $\sin u = u - \frac{u^3}{6} + \frac{u^5}{120} - \cdots$ with $u = 2x$ and $u = 3x$,

$$\sin 2x = 2x - \frac{8x^3}{6} + \frac{32x^5}{120} - \cdots = 2x - \frac{4x^3}{3} + \frac{4x^5}{15} - \cdots,$$

$$\sin 3x = 3x - \frac{27x^3}{6} + \frac{243x^5}{120} - \cdots = 3x - \frac{9x^3}{2} + \frac{81x^5}{40} - \cdots.$$

Adding,

$$\sin 2x + \sin 3x = 5x - \frac{35x^3}{6} + \left(\frac{4}{15} + \frac{81}{40}\right)x^5 + \cdots = 5x - \frac{35x^3}{6} + \frac{55x^5}{24} + \cdots,$$

since $\frac{4}{15} + \frac{81}{40} = \frac{32 + 243}{120} = \frac{275}{120} = \frac{55}{24}$. Multiplying by $x$,

$$x(\sin 2x + \sin 3x) = 5x^2 - \frac{35x^4}{6} + \frac{55x^6}{24} + \cdots$$

and the terms through $x^5$ are

$$x(\sin 2x + \sin 3x) = 5x^2 - \frac{35x^4}{6} + \cdots$$
