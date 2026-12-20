---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q339"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 70
question_label: "70"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x) = 0$ if $x$ is irrational and let $f(x) = 1/q$ if $x$ is the rational number $p/q$ in reduced form $(q > 0)$.
(a) Sketch (as best you can) the graph of $f$ on $(0, 1)$.
(b) Show that $f$ is continuous at every irrational number in $(0, 1)$, but is discontinuous at every rational number in $(0, 1)$.

## Hint

For a rational $p/q$ the value is $1/q$. For an irrational $c$, near $c$ the only rationals $p/q$ with $q$ small have large denominators issue: fix $N$, and the rationals with $q \le N$ are finitely many, so away from them $f(x) < 1/N$.

## Solution

(a) The graph consists of points $(p/q, 1/q)$ for each reduced fraction in $(0,1)$ together with the points $(x, 0)$ for irrational $x$. The heights $1/q$ form a scattered set of spikes: $1/2$ at $1/2$, $1/3$ at $1/3$ and $2/3$, $1/4$ at $1/4$ and $3/4$, and so on, getting lower and denser, with the $x$-axis filled in at the irrationals.

(b) At a rational $r = p/q$: $f(r) = 1/q > 0$, but irrational $x \to r$ give $f(x) = 0$, so the limit is $0 \ne f(r)$. Discontinuous.

At an irrational $c$: given $\varepsilon > 0$, choose $N$ with $1/N < \varepsilon$. There are only finitely many rationals in $(0,1)$ with denominator $q \le N$, so choose $\delta > 0$ avoiding all of them around $c$. For $|x - c| < \delta$, either $x$ is irrational ($f = 0$) or $x = p/q$ with $q > N$ ($f = 1/q < 1/N < \varepsilon$). Hence $|f(x) - f(c)| = |f(x)| < \varepsilon$, and $f$ is continuous at $c$.
